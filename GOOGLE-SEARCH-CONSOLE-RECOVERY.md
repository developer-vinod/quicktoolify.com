# Google Search Console Recovery Plan

This project is in a migration recovery phase. The exported Search Console data from `Mar 21, 2026` to `Jun 22, 2026` contains zero clicks, zero impressions, and no query/page rows. That means there is not enough search-performance data yet for keyword-level tuning. The immediate focus is crawl discovery, canonical consistency, sitemap quality, and redirect cleanup.

## What Was Fixed

- The canonical site URL is `https://www.quicktoolify.com`.
- The apex domain redirects to the `www` canonical host.
- Vercel preview URLs are marked `noindex` through `X-Robots-Tag`.
- The sitemap only includes tool URLs whose `app/tools/<slug>/page.tsx` page exists.
- Category pages only count and list tools with real pages.
- Old removed tool URLs redirect to useful replacement pages where possible.
- Environment secrets were removed from the tracked production template.

## Search Console Actions

Google Search Console domain verification is handled through a Cloudflare DNS TXT record on `quicktoolify.com`:

```text
google-site-verification=...
```

Keep this DNS record in Cloudflare. Because the domain property is verified at DNS level, a `google-site-verification` meta tag in the website HTML is not required.

1. Submit `https://www.quicktoolify.com/sitemap.xml` in Search Console.
2. Use URL Inspection and request indexing for `https://www.quicktoolify.com/`.
3. Request indexing for the highest-value tool URLs first:
   - `https://www.quicktoolify.com/tools/image-compressor`
   - `https://www.quicktoolify.com/tools/image-background-remover`
   - `https://www.quicktoolify.com/tools/pdf-compressor`
   - `https://www.quicktoolify.com/tools/merge-pdf`
   - `https://www.quicktoolify.com/tools/word-counter`
   - `https://www.quicktoolify.com/tools/qr-code-generator-free`
   - `https://www.quicktoolify.com/tools/password-generator`
   - `https://www.quicktoolify.com/tools/resume-builder`
4. Do not bulk-remove old URLs from Search Console unless they expose sensitive or harmful content. For migration cleanup, 301 redirects, 410 responses, and canonical URLs are the correct long-term signals.
5. Re-export Search Console data after Google recrawls. Reports can lag by days.

## Audit Command

Run:

```bash
npm run gsc-recovery-audit
```

Or with a custom export folder:

```bash
GSC_EXPORT_DIR="C:/path/to/search-console-export" npm run gsc-recovery-audit
```

The command writes `scripts/gsc-recovery-report.md`.
