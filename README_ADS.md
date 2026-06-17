Ads configuration and safe deployment
===================================

This project supports loading third-party ad providers, but those scripts can
serve unpredictable creatives (including intrusive popups or adult content).
To reduce risk we gate provider script injection behind environment variables
and provide a QA preview toggle.

Environment variables
---------------------
- `NEXT_PUBLIC_ENABLE_ADS` (boolean, `true`/`false`) — global enable for ad loading.
- `NEXT_PUBLIC_AD_PROVIDER` (string) — currently supported value: `verticallysaturate`.
  If this is not set to `verticallysaturate`, the ad components will show
  neutral placeholders instead of injecting provider scripts.

How to enable live ads on Vercel (recommended review first)
---------------------------------------------------------
1. Go to your Vercel project → Settings → Environment Variables.
2. Add the following for the `Production` environment only:

   - `NEXT_PUBLIC_ENABLE_ADS` = `true`
   - `NEXT_PUBLIC_AD_PROVIDER` = `verticallysaturate`

3. Redeploy the `main` branch.

QA preview (non-production)
---------------------------
- Use the floating toggle (bottom-right) on non-production builds, or append
  `?ads_preview=1` to any URL to preview live creatives locally or on staging.

Safety recommendations
----------------------
- Only enable `verticallysaturate` after manual review of creatives in a
  staging environment. If you observe NSFW or intrusive creatives, disable
  the provider immediately by removing `NEXT_PUBLIC_AD_PROVIDER` and redeploying.
- Prefer trusted ad networks (AdSense, direct buys) with content controls.

Files updated
-------------
- `components/adProviders.ts` — centralized provider list and offset utility.
- `components/*Ad*.tsx` — ad components use provider gating and placeholders.
- `components/AdsPreviewToggle.tsx` — QA toggle to preview ads in non-production.
