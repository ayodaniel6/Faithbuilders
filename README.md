# Faithbuilders

The Faithbuilders website: a fast, mostly static blog built with Next.js.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

- `src/content/content.json`: posts, categories, series and founder profile
- `src/lib/content.ts`: the only place pages read content from (Supabase goes here later)
- `src/lib/site.ts`: email, phone and social links; empty values are hidden
- `public/images`: pictures
- `src/app`: pages and styles

Post bodies are Markdown. Set `status` to `draft` to keep a post off the site.
Videos stay on YouTube: put the link in `youtubeUrl`.

## Deploy

Import the repository in Vercel. Set `NEXT_PUBLIC_SITE_URL` to the full site
address (for example `https://example.org`) once there is a custom domain.
