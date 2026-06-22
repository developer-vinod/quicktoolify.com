# 🚀 QUICKTOOLIFY VERCEL DEPLOYMENT GUIDE

## 📋 CURRENT STATUS

| Component | Status | Issue |
|-----------|--------|-------|
| **Local Build** | ✅ SUCCESS | Compiles without errors |
| **Local Ads** | ✅ ENABLED | `NEXT_PUBLIC_ENABLE_ADS=true` |
| **GitHub** | ✅ SYNCED | Latest code pushed |
| **Vercel Build** | ⏳ PENDING | Needs environment variables |
| **Vercel Ads** | ❌ MISSING | `NEXT_PUBLIC_ENABLE_ADS` not set |

---

## 🔴 WHY ADS NOT SHOWING ON VERCEL

**Root Cause:** Environment variable `NEXT_PUBLIC_ENABLE_ADS` is missing from Vercel production environment.

### Code Flow:
```typescript
// components/adHelpers.ts
export function isAdsEnabled() {
  return process.env.NODE_ENV === 'production' 
    && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true'
}
```

**Local:** ✅ Variable set → Ads show  
**Vercel:** ❌ Variable missing → Ads hidden

---

## 🔧 STEP-BY-STEP VERCEL SETUP

### **Step 1: Access Vercel Environment Settings**

1. Go to: https://vercel.com/dashboard
2. Click project: **quicktoolify.com**
3. Click: **Settings** tab
4. Left sidebar → **Environment Variables**

### **Step 2: Add Critical Variables (ONE BY ONE)**

**MOST IMPORTANT FIRST:**

#### Variable 1️⃣: Enable Ads
```
NAME:  NEXT_PUBLIC_ENABLE_ADS
VALUE: true
ENVIRONMENT: Production
```
Click **"Add"** → **"Save"**

#### Variable 2️⃣: Site URL
```
NAME:  NEXT_PUBLIC_SITE_URL
VALUE: https://www.quicktoolify.com
ENVIRONMENT: Production
```

#### Variable 3️⃣: Backend URL
```
NAME:  NEXT_PUBLIC_BACKEND_URL
VALUE: https://vingos-quicktoolify-backend.hf.space
ENVIRONMENT: Production
```

#### Variable 4️⃣: Supabase URL
```
NAME:  NEXT_PUBLIC_SUPABASE_URL
VALUE: https://jlfrejkhoqduedzzngma.supabase.co
ENVIRONMENT: Production
```

#### Variable 5️⃣: Supabase Key
```
NAME:  NEXT_PUBLIC_SUPABASE_ANON_KEY
VALUE: sb_publishable_5xuh9s3UnwLPzmO47DwYtA_5i6FjLE3
ENVIRONMENT: Production
```

#### Variable 6️⃣: GROQ API Key (Public)
```
NAME:  NEXT_PUBLIC_GROQ_API_KEY
VALUE: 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
ENVIRONMENT: Production
```

#### Variable 7️⃣: GROQ API Key (Private)
```
NAME:  GROQ_API_KEY
VALUE: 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
ENVIRONMENT: Production
```

#### Variable 8️⃣: Google Gemini Key
```
NAME:  GOOGLE_GEMINI_API_KEY
VALUE: AIzaSyCd56vEbbJA9FnOe-XcM05vICWrT0i2bdw
ENVIRONMENT: Production
```

### **Step 3: Optional - Add More Variables (For full functionality)**

Open [`/.env.production`](/.env.production) file in your editor - copy remaining variables you need.

### **Step 4: Redeploy to Apply Changes**

1. Click **Deployments** tab
2. Find latest deployment (top of list)
3. Click **3 dots (...)** on the right
4. Select **Redeploy**
5. Click **"Redeploy"** to confirm

**Wait 2-3 minutes for build to complete...**

---

## ✅ VERIFICATION CHECKLIST

After redeploy:

- [ ] Go to https://www.quicktoolify.com (homepage)
- [ ] Open **Developer Tools** (F12 or Right-click → Inspect)
- [ ] Go to **Console** tab
- [ ] Look for messages: `"Initializing Adsterra..."` or `"Ad provider loaded"`
- [ ] Refresh page (Ctrl+F5 for hard refresh)
- [ ] Check for ad containers appearing on page:
  - Banner ads at top
  - Sidebar skyscraper ads
  - Native ads in content
  - Social bar ads at bottom

**If ads still not showing:**
1. Check variable spelling exactly matches names above
2. Make sure each is set to **Production** environment
3. Hard refresh browser (Ctrl+Shift+R)
4. Check Vercel build logs for errors

---

## 🔐 SECURITY REMINDER

⚠️ **You shared a Vercel token in chat. IMMEDIATELY:**

1. Go to: https://vercel.com/account/tokens
2. Find token: `vcp_18bKBcnt1...`
3. Click **Revoke**
4. Generate new token for future use

**Never share tokens in chat again!**

---

## 📊 ENVIRONMENT VARIABLE BREAKDOWN

### Public Variables (Visible in browser)
These must start with `NEXT_PUBLIC_`:
- NEXT_PUBLIC_ENABLE_ADS
- NEXT_PUBLIC_SITE_URL
- NEXT_PUBLIC_BACKEND_URL
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- NEXT_PUBLIC_GROQ_API_KEY

### Private Variables (Server-only)
These are hidden from browser:
- GROQ_API_KEY
- GOOGLE_GEMINI_API_KEY
- CLOUDINARY_API_SECRET
- REMOVE_BG_API_KEY
- SUPABASE_SERVICE_ROLE_KEY

---

## 🚨 COMMON ISSUES & FIXES

### Issue: Ads still not showing after redeploy
**Solution:** 
- Check build completed successfully (0 errors in Deployments tab)
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache

### Issue: "NEXT_PUBLIC_ENABLE_ADS is not defined" error
**Solution:**
- Variable name must be EXACTLY: `NEXT_PUBLIC_ENABLE_ADS` (case-sensitive)
- Value must be: `true` (not `"true"` in Vercel UI)
- Environment must be set to: **Production**

### Issue: Multiple deployments stuck or failed
**Solution:**
- Go to Settings → Git
- Click "Disconnect" then "Connect" GitHub again
- Manual redeploy from Deployments tab

---

## 📞 NEXT STEPS

1. **Add variables** to Vercel (follow Step 2 above)
2. **Redeploy** (follow Step 4 above)
3. **Verify** ads appear (Verification Checklist)
4. **Monitor** for ad impressions

---

## 📁 FILES CREATED FOR THIS

- `.env.production` - Reference for all Vercel variables
- `VERCEL-DEPLOYMENT-GUIDE.md` - This guide
- Latest code pushed to GitHub with ads fixes

**Status: Ready for Vercel deployment** ✅

