# Banner & Sticky Ads Setup Guide

## Current Status

✅ **Sticky Left Ad** - Working (Left side 160x600)
🔧 **Sticky Right Ad** - FIXED (Now uses separate ad key)
⏳ **Native Banner Ads** - Needs Vercel environment variables

---

## What Was Fixed

### Right Sticky Ad Issue
**Problem**: Both left and right sticky ads were using the **same Adsterra key**. Ad networks typically serve ONE ad per key per page, causing the right ad to not display.

**Solution**: 
- **Left sticky ad**: Uses key `a3ca3f48e5849a4068fb64286f5619be`
- **Right sticky ad**: Now uses key `62a04801372140a106e46c78da1dbbcd` (separate zone)
- Both ads now load independently ✅

---

## Testing Locally

### Sticky Ads (Left & Right)
Add query parameter `?ads_preview=1` to any page URL:
```
http://localhost:3000/?ads_preview=1
http://localhost:3000/category/image-tools?ads_preview=1
```

This enables ad display in development mode without waiting for production build.

### Native Banner Ads
Add query parameter `?native_ads=1` to any page URL:
```
http://localhost:3000/?native_ads=1
http://localhost:3000/category/image-tools?native_ads=1
```

---

## Vercel Production Setup

For **native banner ads** to work on Vercel (production), add these environment variables in Vercel dashboard:

### Required Variables:

1. **`NEXT_PUBLIC_ENABLE_ADS`** ✅ (Already set)
   - Value: `true`
   - Status: Set in Vercel

2. **`NEXT_PUBLIC_ENABLE_NATIVE_BANNERS`** ⏳ (Need to verify)
   - Value: `true`
   - Already in `.env.local` but **needs manual entry in Vercel dashboard**
   - Settings > Environment Variables > Project tab

3. **`NEXT_PUBLIC_NATIVE_AD_HTML`** ⏳ (Need to add)
   - Value: Verticallysaturate native ad script
   ```
   <script async="async" data-cfasync="false" src="https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js"></script><div id="container-62a04801372140a106e46c78da1dbbcd"></div>
   ```
   - This should be added to Vercel Environment Variables

### How to Add in Vercel:
1. Go to https://vercel.com/projects
2. Select `quicktoolify-com` project
3. Click **Settings** → **Environment Variables**
4. Add:
   - Name: `NEXT_PUBLIC_ENABLE_NATIVE_BANNERS`, Value: `true`, Select: Production
   - Name: `NEXT_PUBLIC_NATIVE_AD_HTML`, Value: (paste script above), Select: Production
5. Redeploy the project

---

## Ad Placements

### 1. Sticky Left Ad (160×600)
- **Location**: Fixed to left side of screen
- **Show on**: Screens wider than 768px
- **Hidden on**: Mobile (max-width: 768px)
- **Ad Key**: `a3ca3f48e5849a4068fb64286f5619be`

### 2. Sticky Right Ad (160×600)
- **Location**: Fixed to right side of screen  
- **Show on**: Screens wider than 768px
- **Hidden on**: Mobile (max-width: 768px)
- **Ad Key**: `62a04801372140a106e46c78da1dbbcd` (NEW - separate from left)

### 3. Native Banner Ads (728×90 or custom)
- **Location**: Hero section (top of category pages)
- **Location**: Mid-content section
- **Location**: Below FAQ section
- **Show on**: All screens (responsive)
- **Ad Network**: Verticallysaturate
- **Requires**: `NEXT_PUBLIC_ENABLE_NATIVE_BANNERS = true`

---

## File Changes

### Modified Files:
- `components/StickyRightAd.tsx` - Now uses separate ad key
- Commit: `5db2b90` (feat(ads): use separate ad key...)

### Related Files:
- `components/StickyLeftAd.tsx` - Original key unchanged
- `components/NativeBannerAd.tsx` - Requires Vercel env vars
- `components/adHelpers.ts` - Control logic for ads
- `app/globals.css` - Styling for sticky ads (.sticky-left-ad, .sticky-right-ad)

---

## Troubleshooting

### Native Banners Not Showing?
- [ ] Check: Is `NEXT_PUBLIC_ENABLE_NATIVE_BANNERS=true` set in Vercel?
- [ ] Check: Is `NEXT_PUBLIC_NATIVE_AD_HTML` populated with script?
- [ ] Test locally: Add `?native_ads=1` to URL to bypass env check
- [ ] Check browser console: Are there script loading errors?
- [ ] Check: Ad network might be rate-limiting or rejecting request

### Sticky Right Ad Still Not Showing?
- [ ] Check: Is `NEXT_PUBLIC_ENABLE_ADS=true` set in Vercel?
- [ ] Test locally: Add `?ads_preview=1` to URL to bypass env check
- [ ] Check browser console: Any CORS or CSP errors?
- [ ] Verify: Adsterra account has active zones for both keys
- [ ] Check: Screen width (hidden on mobile < 768px)

### Both Sticky Ads Not Showing on Production?
- [ ] Rebuild and redeploy on Vercel (git push or manual trigger)
- [ ] Clear Vercel cache and redeploy
- [ ] Verify CSP (Content Security Policy) allows Adsterra domains:
  - `verticallysaturate.com`
  - `ldrws.com`
  - (Check `next.config.mjs` CSP header)

---

## Next Steps

Priority order:
1. Add `NEXT_PUBLIC_ENABLE_NATIVE_BANNERS` to Vercel → Redeploy
2. Add `NEXT_PUBLIC_NATIVE_AD_HTML` to Vercel → Redeploy
3. Verify all ads display on production: https://quicktoolify.com
4. Monitor ad performance in analytics

---

## Technical Details

### Why Separate Ad Keys?
- Adsterra (and most ad networks) serve **one ad per key per page**
- Multiple keys = multiple ad slots can load independently
- Left key: `a3ca3f48e5849a4068fb64286f5619be`
- Right key: `62a04801372140a106e46c78da1dbbcd`

### Code References:
- Ad enable check: `components/adHelpers.ts` → `isAdsEnabled()`
- Native ad enable check: → `isNativeBannerEnabled()`
- CSS styling: `app/globals.css` → `.sticky-side-ad` section

---

**Last Updated**: June 21, 2026
**Fixed By**: Sticky right ad separate key fix (commit 5db2b90)
**Next Action**: Add native banner env vars to Vercel
