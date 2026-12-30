# Faithbuilders

The Faithbuilders website: a fast, mostly static blog built with Next.js.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

- `/admin`: sign in to write, edit, publish and delete posts
- `supabase/schema.sql`: tables and access rules; `supabase/seed.sql`: the original posts
- `src/lib/content.ts`: the only place public pages read content from
- `src/content/content.json`: founder profile, plus the posts used when Supabase is not set up
- `vercel.json`: calls `/api/keep-awake` once a day so the free Supabase project is less likely to pause
- `src/lib/site.ts`: email, phone and social links; empty values are hidden

Post bodies are Markdown. Videos stay on YouTube.

## Set up Supabase

1. In the SQL Editor, run `supabase/schema.sql`, then `supabase/seed.sql`.
2. Under Authentication, turn off new sign-ups, then add your user with a password.
3. In the SQL Editor, make that user an admin:
   `insert into public.admins select id from auth.users where email = 'you@example.com';`
4. Copy `.env.example` to `.env.local` and fill in the two values.
5. Add the same two values to the Vercel project's environment variables.

## Deploy

Import the repository in Vercel. Set `NEXT_PUBLIC_SITE_URL` to the full site
address (for example `https://example.org`) once there is a custom domain.
