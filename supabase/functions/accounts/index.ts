// Lets the admin add, reset, turn off and remove accounts. Deployed as the Edge Function "accounts".
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const say = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return say(405, { error: 'POST only' });
  try {
    // Who is asking? The token is checked with the auth server, then the role with the database.
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const { data: who } = await db.auth.getUser(token);
    if (!who?.user) return say(401, { error: 'Please sign in again.' });
    const me = await db.from('members').select('role,active,must_change,owner').eq('user_id', who.user.id).maybeSingle();
    if (me.error) throw me.error;
    if (me.data?.role !== 'admin' || !me.data.active || me.data.must_change) return say(403, { error: 'Only the admin can do this.' });

    const b = await req.json().catch(() => ({}));
    const password = typeof b.password === 'string' ? b.password : '';
    const badPassword = password.length < 8 || password.length > 72;

    if (b.action === 'create') {
      const name = String(b.name || '').trim(), login = String(b.login || '').trim().toLowerCase();
      if (!name || name.length > 60) return say(400, { error: 'Add a name of up to 60 letters.' });
      if (!['student', 'counselor', 'admin'].includes(b.role)) return say(400, { error: 'Choose a role.' });
      if (b.role === 'admin' && !me.data.owner) return say(403, { error: 'Only the owner can add admins.' });
      const isEmail = login.includes('@');
      if (isEmail ? !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(login) || login.length > 120 : !/^[a-z0-9][a-z0-9._-]{2,39}$/.test(login))
        return say(400, { error: 'Use an email, or a login ID of 3 to 40 letters and numbers with no spaces.' });
      if (badPassword) return say(400, { error: 'The password needs at least 8 characters.' });
      const made = await db.auth.admin.createUser({ email: isEmail ? login : `${login}@users.mindbridge.invalid`, password, email_confirm: true });
      if (made.error) return say(400, { error: /already|exists/i.test(made.error.message) ? 'That login is already in use.' : made.error.message });
      const row = await db.from('members').insert({ user_id: made.data.user.id, name, login, role: b.role });
      if (row.error) { await db.auth.admin.deleteUser(made.data.user.id); throw row.error; }
      return say(200, { ok: true });
    }

    if (b.action === 'remove_demo') {
      const demo = await db.from('members').select('user_id').eq('demo', true).neq('role', 'admin');
      if (demo.error) throw demo.error;
      const gone = await Promise.all(demo.data.map((m) => db.auth.admin.deleteUser(m.user_id)));
      const bad = gone.find((r) => r.error);
      if (bad) throw bad.error;
      return say(200, { ok: true });
    }

    // Everything below acts on an existing account. Admins answer to the owner, and nobody can change the owner here.
    const id = String(b.user_id || '');
    if (!/^[0-9a-f-]{36}$/i.test(id)) return say(400, { error: 'Unknown account.' });
    const them = await db.from('members').select('role,owner').eq('user_id', id).maybeSingle();
    if (them.error) throw them.error;
    if (!them.data) return say(404, { error: 'That account no longer exists.' });
    if (them.data.owner) return say(403, { error: 'The owner’s account can’t be changed here.' });
    if (them.data.role === 'admin' && !me.data.owner) return say(403, { error: 'Only the owner can change admins.' });

    if (b.action === 'reset') {
      if (badPassword) return say(400, { error: 'The password needs at least 8 characters.' });
      const flag = await db.from('members').update({ must_change: true }).eq('user_id', id);
      if (flag.error) throw flag.error;
      const r = await db.auth.admin.updateUserById(id, { password });
      if (r.error) throw r.error;
    } else if (b.action === 'active') {
      if (typeof b.active !== 'boolean') return say(400, { error: 'Unknown action.' });
      const r = await db.auth.admin.updateUserById(id, { ban_duration: b.active ? 'none' : '876000h' });
      if (r.error) throw r.error;
      const row = await db.from('members').update({ active: b.active }).eq('user_id', id);
      if (row.error) throw row.error;
    } else if (b.action === 'remove') {
      const r = await db.auth.admin.deleteUser(id);
      if (r.error) throw r.error;
    } else return say(400, { error: 'Unknown action.' });
    return say(200, { ok: true });
  } catch (e) {
    console.error(e);
    return say(500, { error: 'Something went wrong. Please try again.' });
  }
});
