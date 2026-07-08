# MyApp Starter

Minimal starter for Next.js, Supabase, Vercel, and GitHub.

## Setup

1. Install dependencies
2. Copy `.env.example` to `.env.local`
3. Add your Supabase values
4. Start the dev server

```bash
npm install
npm run dev
```

## Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Only use `SUPABASE_SERVICE_ROLE_KEY` on the server side.

## Team workflow notes

- Use GitHub as the shared source of truth
- Keep Codex and Claude Code in separate local clones
- Work from feature branches instead of committing directly to `main`
- Never commit `.env.local`
