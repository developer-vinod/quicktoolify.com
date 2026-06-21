# Native Banner Ads Setup Guide

## Status
✅ Code implementation complete — Native banner components and helpers integrated
✅ Local `.env.local` updated with native banner ad HTML

## What Was Done

### 1. Created Native Banner Infrastructure
- **`components/adHelpers.ts`**: Added `isNativeBannerEnabled()` and `getNativeAdHtml(slot)` functions
- **`components/NativeBannerAd.tsx`**: New client component that:
  - Checks `NEXT_PUBLIC_ENABLE_NATIVE_BANNERS` env var
  - Accepts named `slot` prop (hero, mid, below-faq)
  - Injects ad HTML and re-executes scripts
  - Shows placeholder when ads disabled
  
- **`app/category/[slug]/page.tsx`**: Integrated 3 native banner slots:
  - `hero` — Below hero section, above tools grid
  - `mid` — Between Features & Comparison table  
  - `below-faq` — After testimonials, before "Why Choose"

### 2. Local Configuration
Added to `.env.local`:
```env
NEXT_PUBLIC_ENABLE_NATIVE_BANNERS="true"
NEXT_PUBLIC_NATIVE_AD_HTML="<script async=\"async\" data-cfasync=\"false\" src=\"https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js\"></script><div id=\"container-62a04801372140a106e46c78da1dbbcd\"></div>"
```

## Next: Add to Vercel Production

⚠️ **Important:** `.env.local` only works locally. For production on Vercel, you must add environment variables manually via the Vercel dashboard.

### Steps:

1. **Go to Vercel Project Settings:**
   - Navigate: https://vercel.com/quicktoolify-com/quicktoolify-com/settings/environment-variables
   
2. **Add Two Environment Variables:**

   | Variable Name | Value | Environment |
   |---|---|---|
   | `NEXT_PUBLIC_ENABLE_NATIVE_BANNERS` | `true` | Production |
   | `NEXT_PUBLIC_NATIVE_AD_HTML` | `<script async="async" data-cfasync="false" src="https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js"></script><div id="container-62a04801372140a106e46c78da1dbbcd"></div>` | Production |

3. **Deploy:**
   - Vercel auto-deploys when environment variables change
   - Wait ~2-3 minutes for deployment to complete

4. **Verify:**
   - Visit: https://quicktoolify-com.vercel.app/category/image-tools
   - Check inspect > console for ad script loading
   - Native banners should render in 3 slots

## Code Changes Summary

**Files Modified:**
- `components/adHelpers.ts` (+42 lines) — Native banner helpers
- `components/NativeBannerAd.tsx` (+9 lines) — Client-side ad slot prop wiring
- `app/category/[slug]/page.tsx` (+3 lines) — Added 3 `<NativeBannerAd>` slots
- `.env.local` (+2 vars) — Enable & configure locally

**Build Status:** ✅ Successful (0 errors)
**Git Status:** Changes committed to `main` branch

## How It Works

1. **Server-side:** Category page renders with empty `<NativeBannerAd>` components
2. **Client-side:** Component checks:
   - `isAdsEnabled()` — Are ads globally enabled?
   - `isNativeBannerEnabled()` — Are native banners specifically enabled?
   - `getNativeAdHtml(slot)` — Get HTML for this slot
3. **Script injection:** If HTML found, inject & re-execute any `<script>` tags
4. **Fallback:** If no HTML, show "Ad space / Promote here" placeholder

## Extending: Per-Category Ads

To use different ad HTML per category, modify `app/category/[slug]/page.tsx`:

```typescript
const categoryAdMap = {
  'image-tools': '<script>...</script>...',
  'seo-tools': '<script>...</script>...',
  // ...
}

<NativeBannerAd 
  slot="hero" 
  adHtml={categoryAdMap[cat.slug]} 
  className="native-banner--hero" 
/>
```

## Troubleshooting

| Issue | Solution |
|---|---|
| Native banners not showing | 1. Check `NEXT_PUBLIC_ENABLE_NATIVE_BANNERS=true` in Vercel env<br>2. Check `NEXT_PUBLIC_NATIVE_AD_HTML` has content<br>3. Check browser console for CSP errors |
| Ad scripts blocked | Add domain to `next.config.mjs` CSP header (e.g., `verticallysaturate.com`) |
| Only placeholders show | Environment variables not deployed to production yet |

## Files to Reference

- [components/adHelpers.ts](components/adHelpers.ts) — Helper functions
- [components/NativeBannerAd.tsx](components/NativeBannerAd.tsx) — Component  
- [app/category/[slug]/page.tsx](app/category/[slug]/page.tsx#L190) — Slot integration (line ~190, ~230, ~290)
