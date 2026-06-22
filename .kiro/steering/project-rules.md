---
inclusion: always
---

# QuickToolify — Project Rules & Architecture Guide

## 🏗️ Project Overview
- **Name:** QuickToolify
- **Mission:** #1 ranked free AI-powered tools platform — 211+ tools, no signup, no watermark, 100% free forever
- **Framework:** Next.js 14+ App Router
- **Language:** TypeScript (strict mode, no `any`)
- **Styling:** Tailwind CSS + custom CSS (globals.css)
- **Package Manager:** npm
- **OS:** Windows (win32) / bash shell
- **Live URL:** https://www.quicktoolify.com

## 🎯 SEO Strategy — #1 Ranking Priority
Every page MUST have:
1. **Unique `<title>`** — 50-60 chars, primary keyword first
2. **Meta description** — 150-160 chars, includes CTA ("free", "no signup", "instant")
3. **Canonical URL** — always set `alternates.canonical`
4. **Open Graph** — title, description, image (1200x630), url, siteName
5. **Twitter Card** — summary_large_image
6. **JSON-LD Schema** — minimum: SoftwareApplication + FAQPage + HowTo + BreadcrumbList
7. **robots** — `{ index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } }`

## 📄 Tool Page SEO Content Requirements
Every live tool page MUST have:
- `<h1>` — exact primary keyword (e.g., "PDF Compressor — Compress PDF Free Online")
- `<h2>` — secondary keyword rich heading
- `<h3>` — at least 4-5 sub-headings targeting long-tail keywords
- **Competitor comparison table** — vs top 4 competitors
- **Use cases grid** — 6 use cases with icons
- **Stats bar** — review count, users, processing speed
- **FAQ section** — min 8 Q&As matching "People also ask" SERP features
- **HowItWorks** — 3 steps with schema
- **WhyChoose** — 6 feature cards
- **RelatedTools** — 6 related tools (internal linking)
- **CTABanner** at bottom

## 🔗 Internal Linking Rules
- Every tool page links to 6 related tools via `RelatedTools`
- SEO content section uses `<Link>` for 3-5 inline tool links
- Footer links to all major categories
- Category pages link to all tools in that category

## 🧩 Component Architecture
```
app/
  layout.tsx          — Global metadata, WebSite + Organization schema
  page.tsx            — Homepage
  sitemap.ts          — Auto-generated XML sitemap
  robots.ts           — robots.txt
  tools/[tool]/
    page.tsx          — SSG tool page (metadata + JSON-LD + content)
    [Tool]Client.tsx  — 'use client' interactive component
  category/[slug]/
    page.tsx          — SSG category page
components/
  ToolLayout.tsx      — Sidebar + main wrapper (used on every tool page)
  ToolHeader.tsx      — H1, breadcrumb, badges, rating
  HowItWorks.tsx      — 3-step guide
  WhyChoose.tsx       — Feature grid
  RelatedTools.tsx    — Related tools grid
  FAQ.tsx             — Accordion FAQ
  CTABanner.tsx       — Bottom CTA
  SimpleAdSlots.tsx   — Ad placements
lib/
  categories.ts       — Single source of truth for all categories & tools
```

## ⚡ Performance Rules
- All tool pages are SSG (no `use client` on page.tsx — only in Client components)
- Images: use `next/image` with proper `width`, `height`, `alt`, `loading="lazy"` or `priority`
- No render-blocking scripts
- Fonts: use `next/font` if adding custom fonts
- Bundle: never import heavy libraries in `page.tsx` — only in Client components

## 🔧 Adding a New Tool — Checklist
1. Add to `lib/categories.ts` with `isLive: true`, proper `keyword`
2. Create `app/tools/[slug]/page.tsx` with full SEO metadata + JSON-LD schemas
3. Create `app/tools/[slug]/[ToolName]Client.tsx` for interactive logic
4. Use `ToolLayout` wrapper with correct `activeCategorySlug`
5. Use `ToolHeader` with correct `slug`, `category`, `categorySlug`, `iconBg`, `iconColor`
6. Add all required sections: HowItWorks, WhyChoose, RelatedTools, FAQ, CTABanner
7. Update `RelatedTools` in 3-4 related tool pages to add this tool

## 🏆 Competitor Benchmarks to Beat
- **ilovepdf.com** — PDF tools
- **smallpdf.com** — PDF tools  
- **remove.bg** — Background removal
- **tinypng.com** — Image compression
- **iloveimg.com** — Image tools
- **canva.com** — Image editing
Key differentiators vs all: **100% free, no signup, no watermark, browser-based (no upload), unlimited use**

## 💰 Ad Placements (Monetization)
- `SimpleAdSlots position="top"` — after ToolHeader, before uploader
- `SimpleAdSlots position="between"` — between sections
- `SimpleAdSlots position="middle"` — middle of page
- `StickySkyscraper` — right side on wide screens
- `StickyLeftAd` + `StickyRightAd` — homepage only
- `Banner728` — after hero, bottom of homepage
- `NativeBanner` — mid-homepage (high CTR blends with content)

## 🔐 Security Rules
- Never commit `.env.local` or any secrets
- API routes: validate input, use try/catch, return proper HTTP status codes
- File uploads: validate file type + size before processing
- No `dangerouslySetInnerHTML` except for JSON-LD schemas (safe)
- CSP headers only on processing pages (needed for WASM)

## 📝 Git Workflow
- Feature branches: `feature/tool-name` or `fix/issue-description`
- Never push directly to `main`
- Commit format: `feat: add pdf-compressor tool with full SEO` or `fix: sitemap not including new tools`
- Never commit `.env.local`, `node_modules`, `.next`

## 🚀 Build & Deploy
- Build: `npm run build` — must pass with 0 errors
- Local dev: `npm run dev`
- All pages should be SSG where possible (no dynamic data)
- Verify new pages appear in `/sitemap.xml` after adding

## 📊 SEO Schema Templates
Each tool page uses these schemas:
1. `SoftwareApplication` — tool description, rating, features, offers (price: 0)
2. `FAQPage` — 8-10 Q&As targeting "People also ask"
3. `HowTo` — 3 steps with totalTime and estimatedCost
4. `BreadcrumbList` — Home > Category > Tool
5. `WebPage` (optional but recommended) — boosts E-E-A-T signals
