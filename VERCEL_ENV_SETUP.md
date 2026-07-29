# Vercel Environment Variables Setup
# Go to: https://vercel.com/dashboard → Your Project → Settings → Environment Variables
# Add ALL of these. Select: Production + Preview + Development for each.

## ── REQUIRED (already have these) ──────────────────────────────────────────

NEXT_PUBLIC_SUPABASE_URL=https://jlfrejkhoqduedzzngma.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpsZnJlamtob3FkdWVkenpuZ21hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU4MTk4NTEsImV4cCI6MjA5MTM5NTg1MX0.tImntq0yFhihqWJG03eU2FjsCFpTbF1dB72IwzsLWx4

# NEW — Supabase service role key (for server-side DB writes)
SUPABASE_SERVICE_ROLE_KEY=vcp_3Je8W6aJzOb53AdqTZlcYi6VqQnfceoEWXsFxYeMfnk4cPmP5N0Vw9OV

# Cron secret (authenticates all cron jobs)
CRON_SECRET=quicktoolify2024autoindex

# IndexNow key (key file already in public/)
INDEXNOW_KEY=d2834c24d85ea03c343c96ee20346c0e

# Admin panel access code
ADMIN_ACCESS_CODE=quicktoolify2024secure

## ── SITE URL ────────────────────────────────────────────────────────────────

NEXT_PUBLIC_SITE_URL=https://www.quicktoolify.com

## ── AD QUALITY FILTER ───────────────────────────────────────────────────────
# Keep false until you have 10k+ daily users and ads running
BLOCK_TIER3_ADS=false

## ── AI KEYS (add these too for blog generation) ─────────────────────────────
GROQ_API_KEY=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
GOOGLE_GEMINI_API_KEY=AQ.Ab8RN6LOfDfuEWabvPIUbsfCTZA8HWpEpZqklHi5MeD8XMKoCw

## ── AFTER ADDING ALL VARS → Redeploy once ───────────────────────────────────
# Vercel Dashboard → Deployments → ... → Redeploy
# Or push any small commit to trigger auto-deploy
