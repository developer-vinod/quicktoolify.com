HilltopAds integration
======================

1) Environment (never commit secrets):

- Create a `.env.local` at the project root with:

  HILLTOP_API_BASE=https://user.hilltopads.com
  HILLTOP_API_KEY=your_hilltop_api_key_here

  (optionally) NEXT_PUBLIC_SITE_URL=http://localhost:3000

2) Routes added (server-side proxies; require `HILLTOP_API_KEY`):

- GET `/api/hilltop/stats` -> proxies to `/publisher/listStats`
- GET `/api/hilltop/inventory` -> proxies to `/publisher/inventory`
- GET `/api/hilltop/anti-adblock` -> proxies to `/publisher/antiAdBlock`

3) Test locally:

  - Run dev server: `npm run dev` (or `pnpm dev` / `yarn dev`)
  - In another terminal: `node scripts/fetch-hilltop-stats.js`

4) Next steps I can do for you:

- Enable server-to-server popunder (if Hilltop supports S2S) — requires configuration in your Hilltop dashboard.
- Add periodic job to pull impressions and surface trends in an admin dashboard.
- Enable 'anti-adblock' mode via the proxy and surface whether Hilltop reports anti-adblock triggers.
