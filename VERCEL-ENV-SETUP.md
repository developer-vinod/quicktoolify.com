# Vercel Native Banner Ads Setup - API Method

## Quick Setup (API Command)

If you have a Vercel auth token, run this command:

```powershell
# Step 1: Get your Vercel auth token from: https://vercel.com/account/tokens
# Copy your token and set it as environment variable:
$VERCEL_TOKEN = "your_auth_token_here"

# Step 2: Get your Project ID (quicktoolify-com)
# Find it at: https://vercel.com/projects/quicktoolify-com (in Settings > General)
$PROJECT_ID = "quicktoolify-com"
$TEAM_ID = "vinodgoswami3063"

# Step 3: Add NEXT_PUBLIC_ENABLE_NATIVE_BANNERS
curl.exe -X POST "https://api.vercel.com/v9/projects/$PROJECT_ID/env" `
  -H "Authorization: Bearer $VERCEL_TOKEN" `
  -H "Content-Type: application/json" `
  -d '{"key":"NEXT_PUBLIC_ENABLE_NATIVE_BANNERS","value":"true","target":["production"]}'

# Step 4: Add NEXT_PUBLIC_NATIVE_AD_HTML
curl.exe -X POST "https://api.vercel.com/v9/projects/$PROJECT_ID/env" `
  -H "Authorization: Bearer $VERCEL_TOKEN" `
  -H "Content-Type: application/json" `
  -d '{"key":"NEXT_PUBLIC_NATIVE_AD_HTML","value":"<script async=\"async\" data-cfasync=\"false\" src=\"https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js\"><\/script><div id=\"container-62a04801372140a106e46c78da1dbbcd\"><\/div>","target":["production"]}'

# Step 5: Redeploy
curl.exe -X POST "https://api.vercel.com/v13/deployments" `
  -H "Authorization: Bearer $VERCEL_TOKEN" `
  -H "Content-Type: application/json" `
  -d "{\"name\":\"quicktoolify-com\",\"source\":\"redeploy\",\"project\":\"$PROJECT_ID\"}"
```

---

## Manual Steps (No Token Needed)

If you don't have a token, use this manual method:

### Step 1: Get Your Vercel Auth Token
1. Go to: https://vercel.com/account/tokens
2. Click "Create Token"
3. Name: `quicktoolify-setup`
4. Expiration: 7 days (or more)
5. Scopes: Select `env` (environment variables)
6. Copy the token (you can only see it once!)

### Step 2: Go to Project Settings
1. Visit: https://vercel.com/projects/quicktoolify-com
2. Go to **Settings** tab
3. Click **Environment Variables** (left sidebar)

### Step 3: Add First Variable
- **Name**: `NEXT_PUBLIC_ENABLE_NATIVE_BANNERS`
- **Value**: `true`
- **Environment**: Select `Production` (checkbox)
- Click **Save**

### Step 4: Add Second Variable  
- **Name**: `NEXT_PUBLIC_NATIVE_AD_HTML`
- **Value**: Copy entire script below:
```
<script async="async" data-cfasync="false" src="https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js"></script><div id="container-62a04801372140a106e46c78da1dbbcd"></div>
```
- **Environment**: Select `Production` (checkbox)
- Click **Save**

### Step 5: Redeploy
1. Go to **Deployments** tab
2. Find the latest deployment (should be your "feat(seo)..." commit)
3. Click the **...** menu
4. Select **Redeploy**
5. Confirm

### Step 6: Verify
- Wait ~2 minutes for deployment to complete
- Visit a category page: https://quicktoolify.com/category/image-tools
- Check for native banner ads (top, mid, below FAQ sections)

---

## Verify Setup

After deployment, test with:

```bash
# Test on production
curl -I https://quicktoolify.com/category/image-tools

# Check for environment variables are set (in browser console on prod):
# Open any page and type: window.__ENV
```

---

## If Still Not Working

1. **Check Vercel Build Logs**:
   - Go to Deployments → Latest → Logs
   - Look for any build errors

2. **Clear Browser Cache**:
   - Hard refresh: Ctrl+Shift+R (or ⌘+Shift+R on Mac)

3. **Check CSP Header**:
   - Inspect Network tab → Page request → Response headers
   - Verify `verticallysaturate.com` is whitelisted in `Content-Security-Policy`

4. **Verify Ad Network Key**:
   - Right-sidebar key: `62a04801372140a106e46c78da1dbbcd`
   - Left-sidebar key: `a3ca3f48e5849a4068fb64286f5619be`
   - Ensure Adsterra account has these zones active

---

## Environment Variable Values Reference

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_ENABLE_NATIVE_BANNERS` | `true` |
| `NEXT_PUBLIC_NATIVE_AD_HTML` | `<script async="async" data-cfasync="false" src="https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js"></script><div id="container-62a04801372140a106e46c78da1dbbcd"></div>` |

---

**Status**: Ready to add environment variables to Vercel
**Next**: Follow either API Method (if you have token) or Manual Steps (via UI)
