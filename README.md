# MindBridge

A check-in and counselor booking site for school students in India. Plain HTML, CSS and JavaScript, no build step. Hosted on GitHub Pages, with data in Supabase.

- **Check in:** one mood a day, visible only to the student.
- **Talk:** advice written in advance (`assets/help.js`). It is not AI. Messages that suggest danger bring up helplines straight away. Nothing typed here is saved or sent.
- **Book:** requests to the guidance team, answered at `/staff/`.
- **Calm:** breathing, grounding and a study timer.

## Change the school's details
Edit `assets/config.js`. The counselor names and room in it are samples.

## Database
`supabase/setup.sql` creates everything in an empty Supabase project. In the dashboard, turn on **Authentication > Sign In / Providers > Allow anonymous sign-ins**.

To add a counselor: create a user under Authentication > Users, then run
`insert into public.staff (user_id, display_name) select id, 'Their name' from auth.users where email = 'their@email';`

## Tests
    node tests/help.test.mjs
    npm i --no-save @electric-sql/pglite playwright
    node tests/database.test.mjs
    node tests/site.test.mjs
