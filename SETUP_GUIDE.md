# QuickToolify Blog Automation System — Setup & Usage Guide

> **Automated Blog Generator for QuickToolify**  
> Generates SEO-optimized blogs about tools using Groq AI + Supabase

---

## 📋 Quick Start (5 Minutes)

### 1️⃣ **Prerequisites Check**
```bash
# Verify you have Node.js installed
node --version  # Should be 16+ 

# Verify Groq API key is set
echo $GROQ_API_KEY
```

### 2️⃣ **Install Dependencies**
```bash
cd auto-blog-ganrate-quicktoolify
npm install
```

### 3️⃣ **Test Groq Connection**
```bash
npm run test-groq
```

### 4️⃣ **Generate Your First Blog**
```bash
npm run generate-blogs  # Generates 1 random blog
# or
npm run generate-single -- "How to use Image Background Remover"
```

### 5️⃣ **View Generated Blog**
```bash
# Blogs are saved to:
# - File: content/blogs/[slug].mdx
# - Database: Supabase blogs table
```

---

## 📁 **Project Structure**

```
auto-blog-ganrate-quicktoolify/
├── src/
│   ├── lib/
│   │   ├── quicktoolify-data.ts          ← 211 tools + keywords + URLs
│   │   ├── blog-generator-qt.ts          ← Core AI blog generation
│   │   ├── supabase.ts                   ← Database connection
│   │   ├── logger.ts                     ← Logging system
│   │   └── m5motors-data.ts              ← (Old - can delete)
│   ├── app/
│   │   ├── admin/                        ← Admin dashboard
│   │   ├── api/                          ← API routes
│   │   └── blog/                         ← Blog display pages
│   └── components/
├── scripts/
│   ├── generate-blogs-qt.mjs             ← Batch blog generation
│   ├── generate-single-blog.mjs          ← Single blog generation
│   ├── schedule-daily-blog-qt.mjs        ← Daily automation
│   ├── list-blog-topics.mjs              ← Show available topics
│   └── test-groq.mjs                     ← Test AI connection
├── content/
│   └── blogs/                            ← Generated .mdx files
├── .env.local                            ← Configuration (keep secret!)
└── package.json
```

---

## 🎯 **Available Commands**

### Generate Blogs

```bash
# Generate 1 random blog
npm run generate-blogs

# Generate specific topic
npm run generate-single -- "How to use Image Compressor"

# List all available topics
npm run list-topics

# Show topics for specific category
npm run list-topics -- "Image Tools"
```

### Scheduling & Automation

```bash
# Schedule daily blog generation (9 AM)
npm run daily-blog

# Check scheduled jobs
npm run daily-blog -- status

# Stop scheduler
npm run daily-blog -- stop
```

### Testing & Debugging

```bash
# Test Groq AI connection
npm run test-groq

# Test Supabase connection
npm run test-supabase

# Show blog statistics
npm run stats

# View recent blog logs
npm run logs
```

---

## 📊 **Data & Configuration**

### Tool Categories (15 Total)
- Image Tools (16 tools)
- SEO Tools (30 tools)
- PDF Tools (22 tools)
- Converter Tools (21 tools)
- Text Tools (16 tools)
- Color Tools (13 tools)
- Developer Tools (22 tools)
- Video Tools (14 tools)
- Audio Tools (11 tools)
- Web Tools (14 tools)
- Random Tools (12 tools)
- Date & Time Tools (8 tools)
- File Tools (12 tools)
- AI Writer Tools (13 tools)
- Excel Tools (13 tools)

### Configuration Files

**`src/lib/quicktoolify-data.ts`**
```typescript
// All 211 tools organized by category
ALL_TOOLS = {
  'Image Tools': [
    { name: 'Image Background Remover', slug: '...', keyword: '...' },
    ...
  ],
  ...
}

// Site URLs for internal linking
SITE_URLS = {
  home: 'https://www.quicktoolify.com',
  categories: { ... },
}

// SEO keywords by category
SEO_KEYWORDS = {
  'Image Tools': ['remove background', 'compress image', ...],
  ...
}
```

---

## 🚀 **How Blog Generation Works**

### Step 1: Topic Selection
```
1. Randomly pick a tool from ALL_TOOLS
2. Generate a blog topic about that tool
   (e.g., "How to use Image Background Remover - Complete Guide")
```

### Step 2: AI Content Generation
```
2. Send topic + Groq prompt to AI
3. Groq llama-3.3-70b generates:
   - Title (SEO-optimized)
   - Meta description (160 chars)
   - Content (1500-2000 words)
   - Tags
   - Slug (URL-friendly)
```

### Step 3: Save & Index
```
3. Save to file: content/blogs/[slug].mdx
4. Save to Supabase: blogs table
5. Log: src/logs/blogs.log
```

### Step 4: Publish (Optional)
```
4. Sync to main QuickToolify blog page
5. Update sitemap
6. Notify social media (if enabled)
```

---

## 📝 **Blog Content Structure**

Each generated blog includes:

```markdown
---
title: "How to Use Image Background Remover - Complete Guide"
slug: "image-background-remover-complete-guide"
excerpt: "Learn how to remove backgrounds from images..."
tags: ["tutorial", "image-tools", "how-to", ...]
category: "Tools & Guides"
seoTitle: "Image Background Remover - Complete Guide"
seoDescription: "Step-by-step guide to remove backgrounds..."
---

## 🎯 Introduction
[100-150 words]

## 📋 What is [Tool Name]?
[300-350 words]

## 💡 How-To Guide
[300-350 words]

## ⚡ Pro Tips
[200-250 words]

## 🔗 Related Tools
[150-200 words]

## ❓ FAQ
[200-250 words]

## 📌 Conclusion
[100-150 words]
```

---

## 🔗 **Internal Linking Strategy**

Blogs automatically include links to:
- **Related tools** in the same category
- **Related categories** (e.g., Image → Converter tools)
- **Main pages** (Home, About, All Tools)
- **SEO category pages** (Best Image Tools, Top PDF Converters, etc.)

---

## 📊 **Monitoring & Logs**

### View Blog Generation Logs
```bash
# Show recent logs
tail -f logs/blogs.log

# Show error logs only
grep ERROR logs/blogs.log

# Show statistics
npm run stats
```

### Logs Include
```
[2026-06-23 09:15:42] INFO: Generating blog: "How to use Image Compressor"
[2026-06-23 09:15:47] INFO: AI response received (2847 chars)
[2026-06-23 09:15:48] SUCCESS: Blog generated - "image-compressor-guide"
[2026-06-23 09:15:49] SUCCESS: Saved to file: content/blogs/image-compressor-guide.mdx
[2026-06-23 09:15:50] SUCCESS: Saved to Supabase blogs table
```

---

## 🔒 **Security & Environment Variables**

### `.env.local` (NEVER commit to Git)
```
GROQ_API_KEY=...                    # Groq AI API key
SUPABASE_URL=...                    # Supabase project URL
SUPABASE_ANON_KEY=...               # Supabase public key
SUPABASE_SERVICE_ROLE_KEY=...       # Supabase secret key
ADMIN_ACCESS_CODE=1947              # Admin panel access code
```

### Already in `.gitignore`
```
.env.local
.env.*.local
logs/
content/blogs/
```

---

## 🧪 **Testing**

### Test 1: Groq Connection
```bash
npm run test-groq
# Output: ✓ Groq API connected successfully
```

### Test 2: Generate Single Blog
```bash
npm run generate-single -- "Best free image tools"
# Output: ✓ Blog generated and saved
```

### Test 3: Check Supabase
```bash
npm run test-supabase
# Output: ✓ Supabase connected, X blogs found
```

### Test 4: Daily Scheduler
```bash
npm run daily-blog
# Will generate 1 blog each day at 9 AM
```

---

## 🎯 **Usage Examples**

### Example 1: Generate 1 Blog Daily
```bash
# Schedule in crontab (Linux/Mac)
0 9 * * * cd ~/quicktoolify/auto-blog-ganrate-quicktoolify && npm run daily-blog

# Or on Windows, use Task Scheduler
# Run: npm run daily-blog
# Schedule: Daily at 9:00 AM
```

### Example 2: Generate Multiple Blogs at Once
```bash
# Edit script to generate 5 blogs
npm run generate-blogs -- --count 5
```

### Example 3: Generate Blogs for Specific Category
```bash
npm run generate-single -- --category "Image Tools"
```

### Example 4: Monitor Blog Generation
```bash
# Watch logs in real-time
npm run logs -- --follow

# View last 50 generation events
npm run logs -- --lines 50 --filter "SUCCESS"
```

---

## 📈 **Performance & Limits**

| Metric | Value |
|--------|-------|
| **Avg Blog Gen Time** | 15-20 seconds |
| **Max Tokens per Blog** | 3500 |
| **Avg Blog Length** | 1500-2000 words |
| **Groq API Limit** | ~100 requests/min |
| **Supabase DB Size** | Unlimited |
| **File Storage** | ~200-300 KB per blog (.mdx) |

---

## ⚠️ **Troubleshooting**

### Issue: "GROQ_API_KEY not found"
```
Solution: Add GROQ_API_KEY to .env.local
echo "GROQ_API_KEY=gsk_..." >> .env.local
```

### Issue: "Supabase connection failed"
```
Solution: Check environment variables
npm run test-supabase
```

### Issue: "AI response parsing error"
```
Solution: Check Groq response format
npm run test-groq -- --verbose
```

### Issue: "Blog not saving to file"
```
Solution: Check write permissions
mkdir -p content/blogs
chmod 755 content/blogs
```

---

## 📞 **Support & Documentation**

### Related Files
- [QUICKTOOLIFY DATA](./src/lib/quicktoolify-data.ts) — All tools & keywords
- [GROQ AI DOCS](https://console.groq.com) — API documentation
- [SUPABASE DOCS](https://supabase.com/docs) — Database guide

### Quick Links
- **QuickToolify Main Site**: https://www.quicktoolify.com
- **Blog Page**: https://www.quicktoolify.com/blog
- **Admin Panel**: https://www.quicktoolify.com/admin

---

## ✅ **Next Steps**

1. ✅ Setup complete! Generated first blog
2. 🔄 **Test scheduling**: `npm run daily-blog`
3. 🔗 **Connect to main site**: Copy blogs to main QuickToolify blog page
4. 📊 **Monitor**: Watch logs for generation status
5. 🚀 **Go live**: Enable auto-publishing

---

**Status**: ✅ Ready for Production  
**Last Updated**: June 23, 2026  
**Version**: 1.0.0
