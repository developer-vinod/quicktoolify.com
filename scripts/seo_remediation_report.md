# SEO Remediation Report
Generated: 2026-06-20T13:10:58.213Z

Summary:
- Total tool pages scanned: 238
- Pages needing attention (score>0): 213

Priority rules: missing canonical(+50), missing OG(+40), missing images(+30), missing twitter(+20), empty title/desc(+50), short desc<120(+20), long title>60(+15), long desc>155(+10)

## Top 40 pages to fix

|Score|Slug|Title length|Desc length|Canonical|OG|Twitter|Images|Notes|
|---:|---|---:|---:|---:|---:|---:|---:|---|
|240|processing|0|0|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, empty-title, empty-desc|
|210|result|0|23|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, empty-title, short-desc|
|175|blur-image|63|111|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, long-title, short-desc|
|175|image-straightener|72|110|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, long-title, short-desc|
|175|text-summarizer-pro|74|93|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, long-title, short-desc|
|175|video-aspect-ratio-converter|62|41|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, long-title, short-desc|
|160|angle-unit-converter|54|43|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|ascii-text-converter|54|36|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|audio-fade-effects|51|42|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|audio-info-extractor|54|43|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|audio-splitter|48|46|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|barcode-reader|48|40|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|base64-file-encoder|53|45|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|color-palette-extractor|57|43|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|color-shades-generator|56|63|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|color-space-converter|55|43|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|file-metadata-extractor|57|37|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|file-size-converter|53|42|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|html-minifier|47|61|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|image-info-extractor|54|32|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|json-path-extractor|53|40|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|link-extractor|48|36|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|markdown-to-html|50|67|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|markdown-to-json|50|40|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|meta-tags-extractor|53|53|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|number-base-converter|55|56|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|page-title-extractor|54|30|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|pdf-metadata-editor|53|38|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|qr-code-reader|48|37|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|random-date-generator|55|37|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|reading-time-estimator|56|45|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|schema-validator|50|50|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|text-analytics-tool|53|47|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|text-diff-checker|51|39|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|url-metadata-extractor|56|30|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|video-metadata-extractor|58|47|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|160|xml-to-json|55|32|no|no|no|no|no-canonical, no-OG, no-Twitter, no-image, short-desc|
|135|contrast-checker|75|119|no|yes|no|no|no-canonical, no-Twitter, no-image, long-title, short-desc|
|125|excel-formula-builder|69|114|yes|no|no|no|no-OG, no-Twitter, no-image, long-title, short-desc|
|125|excel-to-json|70|114|yes|no|no|no|no-OG, no-Twitter, no-image, long-title, short-desc|

## Suggested fixes (apply in this order)
1. Add `alternates: { canonical: ... }` where missing.
2. Ensure `openGraph` metadata is present with `title`, `description`, `images` (1200x630).
3. Add `twitter` card metadata where missing.
4. Fix empty pages (`processing`, `result`) by adding proper title/description or removing page.
5. Trim titles to <=60 chars and descriptions to 120-155 chars.
6. Run Lighthouse CI (workflow added) and fix top CWV issues.