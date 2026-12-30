# MindBridge

A check-in and counselor booking site for school students in India. Plain HTML, CSS and JavaScript, no build step. Hosted on GitHub Pages, with data in Supabase. Everyone signs in, and only the admin can add people. “Get help now” works without signing in.

- **Check in:** one mood a day, visible only to the student.
- **Talk:** advice written in advance (`assets/help.js`). It is not AI. Messages that suggest danger bring up helplines straight away. Nothing typed here is saved or sent.
- **Book:** requests to the guidance team, answered at `/staff/`.
- **People:** the admin adds, resets, turns off and removes accounts at `/admin/`. Only the owner can manage other admins.
- **Calm:** breathing, grounding and a study timer.

## Change the school's details
Edit `assets/config.js`. The counselor names and room in it are samples.

## Publishing a change
Browsers keep old copies of scripts for a while. After changing any `.js` or `.css` file, raise the number in every `?v=` in the three `index.html` files, so pages and scripts update together.

## Accounts and database
- `supabase/setup.sql` creates everything in an empty Supabase project.
- `supabase/functions/accounts` is the Edge Function behind the People page.
- A login opens nothing unless it has an active row in `members`, so signing up directly with Supabase gives no access. Still, turn off **Allow new users to sign up** and **Allow anonymous sign-ins** under Authentication > Sign In / Providers.
- The owner is the first admin, and the only one who can add or remove other admins. Create a user under Authentication > Users, then run
  `insert into public.members (user_id, name, login, role, owner) select id, 'Admin', email, 'admin', true from auth.users where email = 'you@example.com';`

## Gujarati
The ગુજરાતી button at the top switches the site. All the Gujarati is in `assets/lang.js`, next to its English; counselor names and the room are in `assets/config.js`. If you change English text, change its key in `lang.js` too: the tests fail when something is left untranslated.

## Demo data
`supabase/demo.sql` adds demo people, moods and requests. “Remove all demo data” on the People page deletes them all.

## Forgotten passwords
People who sign in with an email can ask for a reset link. For this to work, in the Supabase dashboard:
1. Authentication > URL Configuration: set both **Site URL** and a **Redirect URL** to the live address, ending in `/`.
2. Authentication > Emails > SMTP Settings: add an email sender. Without one, Supabase only emails members of its own project team.

People with a login ID have no email, so an admin resets them on the People page.

## Tests
    node tests/help.test.mjs
    npm i --no-save @electric-sql/pglite playwright
    node tests/database.test.mjs
    node tests/site.test.mjs
