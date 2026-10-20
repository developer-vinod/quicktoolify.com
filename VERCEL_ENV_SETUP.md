# Vercel Environment Variables Setup

> ⚠️ **ROTATE ALL SECRETS LISTED BELOW — THEY WERE PREVIOUSLY COMMITTED TO SOURCE.**
>
> Previous revisions of this file contained real production secret values.
> Treat every secret in this list as **compromised** and rotate it in Vercel:
>
> 1. `CRON_SECRET` — used to authenticate all cron/admin API routes via
>    `Authorization: Bearer <CRON_SECRET>`. Rotate, then update any local
>    `.env.local` and any external callers (e.g. Vercel Cron schedules).
> 2. `SUPABASE_SERVICE_ROLE_KEY` — server-side Supabase key that **bypasses
>    Row-Level Security**. Rotate in the Supabase dashboard → Project
>    Settings → API → Service Role Key, then update in Vercel.
> 3. `ADMIN_ACCESS_CODE` — admin panel access code. Rotate and update in
>    Vercel.
> 4. `INDEXNOW_KEY` — by design this is public (verified by a key file at
>    the site root in `public/`), so it does not need rotation unless you
>    also change the key file.
>
> `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are
> public-by-design values and do not require rotation.
>
> Go to: https://vercel.com/dashboard → Your Project → Settings →
> Environment Variables. Add ALL of these. Select:
> Production + Preview + Development for each.

## ── REQUIRED ──────────────────────────────────────────────────────────────

NEXT_PUBLIC_SUPABASE_URL=<your-supabase-project-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>

# Supabase service role key (for server-side DB writes — keep SECRET)
SUPABASE_SERVICE_ROLE_KEY=<rotate-me-in-supabase-dashboard>

# Cron secret (authenticates all cron jobs — sent as Authorization: Bearer)
CRON_SECRET=<generate-a-new-high-entropy-secret>

# IndexNow key (key file already in public/)
INDEXNOW_KEY=<your-indexnow-key>

# Admin panel access code
ADMIN_ACCESS_CODE=<rotate-me>

## ── SITE URL ────────────────────────────────────────────────────────────────

NEXT_PUBLIC_SITE_URL=https://www.quicktoolify.com

