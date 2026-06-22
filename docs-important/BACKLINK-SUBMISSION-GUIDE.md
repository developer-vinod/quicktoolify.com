# Quicktoolify — Backlink & Indexing Submission Guide

## Priority 1: Free Tool Directories (Submit Today)

### 1. ProductHunt
- URL: https://www.producthunt.com/posts/new
- Title: "Quicktoolify — 150+ Free Online Tools, No Signup"
- Tagline: "PDF, image, video, SEO & AI tools. No account. Files deleted instantly."
- Topics: Productivity, Developer Tools, Design Tools
- **Best day to launch: Tuesday or Wednesday morning (US time)**

### 2. AlternativeTo
- URL: https://alternativeto.net/software/add/
- Name: Quicktoolify
- Category: Online Services > File Conversion
- Description: Free online tools for PDF, image, video, SEO, calculators. 150+ tools, no signup.
- Alternatives to add: ILovePDF, Smallpdf, TinyPNG, Remove.bg, Canva

### 3. Hacker News — Show HN
- URL: https://news.ycombinator.com/submit
- Title: "Show HN: Quicktoolify – 150+ free online tools, no signup, files deleted instantly"
- **Post on weekday morning (9-10am EST)**

### 4. Reddit Submissions
Post in these subreddits (one per week, not all at once):
- r/webdev — "Built 150+ free online tools — PDF, image, video, SEO, calculators. No signup."
- r/InternetIsBeautiful — "Quicktoolify: 150+ free tools in one place, no account needed"
- r/productivity — "Free alternative to ILovePDF + TinyPNG + Remove.bg in one site"
- r/india — "Free tools for Indians: EMI calculator, GST calculator, passport photo maker"
- r/sideprojects — Share your build story

### 5. GitHub Awesome Lists
Submit PRs to these repos:
- https://github.com/awesome-selfhosted/awesome-selfhosted
- https://github.com/jnv/lists (find relevant list)
- https://github.com/ripienaar/free-for-dev
  - Add under "Tools for Teams and Collaboration" or "Other Free Resources"

### 6. Dev.to Article
Write a post: "I built 150+ free online tools — here's what I learned"
- URL: https://dev.to/new
- Include link to quicktoolify.com
- Tag: #webdev #nextjs #tools #productivity

### 7. Indie Hackers
- URL: https://www.indiehackers.com/post/new
- Share your story building Quicktoolify

---

## Priority 2: Tool-Specific Directories

| Tool | Directory to Submit |
|------|-------------------|
| PDF tools | https://www.capterra.com/pdf-software/ |
| Image tools | https://www.g2.com/categories/image-editing |
| SEO tools | https://www.saashub.com/seo-tools |
| Calculator | https://www.calculatorsoup.com (link exchange) |
| All tools | https://www.toolify.ai/submit |
| All tools | https://theresanaiforthat.com/submit/ |
| All tools | https://www.futurepedia.io/submit-tool |

---

## Priority 3: Blog Content (Target These Keywords)

Write these blog posts — they have HIGH search volume and LOW competition:

| Blog Post Title | Target Keyword | Monthly Searches |
|----------------|---------------|-----------------|
| "How to compress PDF online for free without losing quality" | compress pdf online free | 40,000/mo |
| "Best free image compressor online 2026 (no signup)" | compress image online free | 35,000/mo |
| "Free EMI calculator India — home loan, car loan" | emi calculator free | 25,000/mo |
| "How to remove background from image free (no Photoshop)" | remove background free | 20,000/mo |
| "Free word counter online — count words, characters, reading time" | word counter online free | 18,000/mo |
| "Best free PDF tools 2026 — better than ILovePDF" | ilovepdf alternative free | 12,000/mo |
| "Free GST calculator India 2026" | gst calculator india | 10,000/mo |
| "How to merge PDF files online for free" | merge pdf online free | 8,000/mo |

---

## Priority 4: Google Search Console — Manual Indexing

Go to: https://search.google.com/search-console/

Use URL Inspection → Request Indexing for these URLs (do 10/day):

**Day 1:**
1. https://www.quicktoolify.com/
2. https://www.quicktoolify.com/pdf-tools/compress-pdf
3. https://www.quicktoolify.com/image-tools/image-compressor
4. https://www.quicktoolify.com/image-tools/remove-background
5. https://www.quicktoolify.com/calculator-tools/emi-calculator
6. https://www.quicktoolify.com/calculator-tools/bmi-calculator
7. https://www.quicktoolify.com/calculator-tools/gst-calculator
8. https://www.quicktoolify.com/text-tools/word-counter
9. https://www.quicktoolify.com/pdf-tools/merge-pdf
10. https://www.quicktoolify.com/developer-tools/json-formatter

**Day 2:**
1. https://www.quicktoolify.com/image-tools/image-resizer
2. https://www.quicktoolify.com/image-tools/image-converter
3. https://www.quicktoolify.com/security-tools/password-generator
4. https://www.quicktoolify.com/security-tools/qr-code-generator
5. https://www.quicktoolify.com/video-tools/video-compressor
6. https://www.quicktoolify.com/video-tools/video-to-mp3
7. https://www.quicktoolify.com/downloader-tools/youtube-downloader
8. https://www.quicktoolify.com/downloader-tools/instagram-dp-viewer
9. https://www.quicktoolify.com/seo-tools/seo-analyzer
10. https://www.quicktoolify.com/calculator-tools/age-calculator

**Day 3:**
1. https://www.quicktoolify.com/pdf-tools
2. https://www.quicktoolify.com/image-tools
3. https://www.quicktoolify.com/calculator-tools
4. https://www.quicktoolify.com/text-tools
5. https://www.quicktoolify.com/developer-tools
6. https://www.quicktoolify.com/video-tools
7. https://www.quicktoolify.com/security-tools
8. https://www.quicktoolify.com/seo-tools
9. https://www.quicktoolify.com/downloader-tools
10. https://www.quicktoolify.com/ai-tools

---

## Priority 5: Google Search Console Indexing API Setup

To enable the auto-index route to submit directly to Google:

1. Go to: https://console.cloud.google.com/
2. Create a project (or use existing)
3. Enable "Web Search Indexing API"
4. Create a Service Account → Download JSON key
5. Go to Google Search Console → Settings → Users and permissions
6. Add the service account email as an **Owner**
7. In Vercel env vars, add:
   ```
   GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY=<paste entire JSON key as single line>
   ```

This allows the cron job to submit 200 URLs/day directly to Google.

---

## Timeline Expectations

| Action | Expected Result | Timeline |
|--------|----------------|----------|
| Fix robots.txt (done) | Google stops hitting /api/ 5xx | 1-2 weeks |
| Fix sitemap (done) | Google re-crawls correct URLs | 1-2 weeks |
| Manual URL inspection (10/day) | Top pages indexed | 1-3 days each |
| ProductHunt launch | Backlinks + traffic spike | Launch day |
| Reddit posts | Referral traffic | 1-3 days |
| Blog posts (long-form) | Organic rankings | 4-8 weeks |
| Domain authority building | Sustained organic growth | 3-6 months |
