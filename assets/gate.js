// The front door. Shows sign in, then a new password on first use, then the page.
// <body data-need="counselor admin"> limits a page to those roles.
{
  const $ = id => document.getElementById(id);
  const need = (document.body.dataset.need || '').split(' ').filter(Boolean), home = document.body.dataset.home || './';
  const help = $('help');
  window.openHelp = () => { if (help.showModal) help.showModal(); else help.setAttribute('open', ''); };
  if (help) { // iPhones before iOS 15.4 have no showModal, so the box is opened by hand there.
    $('room').textContent = window.MB.room;
    $('sos').onclick = window.openHelp;
    help.querySelector('form').onsubmit = e => { if (!help.close) { e.preventDefault(); help.removeAttribute('open'); } };
    help.onclick = e => { if (e.target === help && help.close) help.close(); };
  }
  const state = s => { document.body.dataset.state = s; };
  const enter = async () => {
    let me;
    try { me = await store.member(); }
    catch (e) { if (e?.name?.startsWith('Auth') && e.status && e.status < 500) { await store.signOut(); me = null; } else return state('stuck'); }
    if (me && !me.active) { await store.signOut(); if (need.length) return location.replace(home); $('in-msg').textContent = 'This account isn’t switched on. Ask whoever gave you the login.'; return state('out'); }
    if (need.length && (!me || me.must_change || !need.includes(me.role))) return location.replace(home);
    if (!me) return state('out');
    if (me.must_change) return state('new');
    window.me = me; $('who-am-i').textContent = me.name;
    for (const a of document.querySelectorAll('[data-role]')) a.hidden = !a.dataset.role.split(' ').includes(me.role);
    state('in'); dispatchEvent(new Event('mb-in'));
  };
  for (const b of document.querySelectorAll('.sign-out')) b.onclick = async () => { await store.signOut(); location.replace(home); };
  $('retry').onclick = () => { state('wait'); enter(); };
  if ($('sign-in')) {
    $('sign-in').onsubmit = async e => {
      e.preventDefault(); const btn = e.submitter || $('sign-in').querySelector('button'); $('in-msg').textContent = '';
      if (!$('in-login').value.trim() || !$('in-pass').value) { $('in-msg').textContent = 'Enter your login and your password.'; return; }
      btn.disabled = true;
      try { await store.signIn($('in-login').value, $('in-pass').value); $('in-pass').value = ''; await enter(); }
      catch (err) {
        $('in-msg').textContent = err?.code === 'user_banned' ? 'This account isn’t switched on. Ask whoever gave you the login.'
          : err?.status === 429 ? 'Too many tries. Wait a few minutes, then try again.'
          : err?.status === 400 ? 'That login and password don’t match.' : 'Couldn’t sign in. Check your connection and try again.';
      }
      btn.disabled = false;
    };
    $('new-pass').onsubmit = async e => {
      e.preventDefault(); const a = $('np-1').value, msg = $('np-msg'), btn = $('new-pass').querySelector('.main-btn');
      if (a.length < 8) { msg.textContent = 'Use at least 8 characters.'; return; }
      if (a !== $('np-2').value) { msg.textContent = 'The two passwords don’t match.'; return; }
      btn.disabled = true; msg.textContent = '';
      try { await store.newPassword(a); $('new-pass').reset(); await enter(); }
      catch (err) { msg.textContent = err?.code === 'same_password' ? 'Choose a different password from the one you were given.' : err?.code === 'weak_password' ? 'That password is too easy to guess. Try a longer one.' : 'That didn’t save. Please try again.'; }
      btn.disabled = false;
    };
  }
  enter();
}
