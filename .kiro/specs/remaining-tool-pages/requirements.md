# Requirements: Remaining 17 Tool Pages

## Overview
Build the final 17 tool pages to reach 239 total live tools on QuickToolify.

## Tools to Build

| Slug | Name | Category | Keyword |
|------|------|----------|---------|
| csv-to-json-converter-online | CSV to JSON Converter (Online) | Converter Tools | csv to json converter free |
| epoch-converter | Epoch Converter | Converter/Calculator Tools | epoch converter |
| file-metadata-extractor | File Metadata Extractor | File Tools | file metadata extractor |
| ip-whois-lookup-advanced | IP WHOIS Lookup (Advanced) | Network Tools | ip whois lookup free |
| mp3-cutter-trimmer-online | MP3 Cutter | Audio Tools | mp3 cutter online free |
| number-base-converter | Number Base Converter | Converter Tools | number base converter |
| plagiarism-detector-pro | Plagiarism Checker - Advanced | Text Tools | plagiarism checker advanced free |
| qr-code-generator | QR Code Generator | File Tools | qr code generator |
| random-address-generator | Random Address Generator | Random Tools | random address generator |
| random-color-generator-palette | Random Color Generator (Palette) | Random Tools | random color generator palette |
| random-name-picker | Random Name Picker | Random Tools | random name selector free |
| random-string-generator | Random String Generator | Random Tools | random string generator |
| random-team-generator | Random Team Generator | Random Tools | random team generator |
| screen-recording-tool | Screen Recording Tool | Video Tools | screen recorder online free |
| video-reverser | Video Reverser | Video Tools | reverse video online free |
| video-to-mp3-advanced | Video to MP3 Converter (Advanced) | Audio/Video Tools | video to mp3 converter free |
| video-to-mp3-converter | Video to MP3 Converter | Video Tools | video to mp3 converter free online |

## Requirements per Tool Page

### R1 - Page File (page.tsx)
Each tool MUST have `app/tools/[slug]/page.tsx` with:
- Full SEO metadata (title 50-60 chars, description 150-160 chars, keywords)
- Open Graph tags (title, description, image, url, siteName)
- Twitter Card (summary_large_image)
- Canonical URL (`alternates.canonical`)
- robots config (index: true, follow: true, googleBot settings)
- 4 JSON-LD schemas: SoftwareApplication, FAQPage, HowTo, BreadcrumbList
- Correct category breadcrumb path

### R2 - Client Component ([ToolName]Client.tsx)
Each tool MUST have a `'use client'` component with:
- Functional interactive UI relevant to the tool
- Input fields appropriate for the tool type
- Process/generate/convert button
- Result display area
- No `any` TypeScript types
- Proper error handling

### R3 - Page Structure
Every page.tsx MUST use:
- `<ToolLayout>` wrapper
- `<ToolHeader>` with correct slug, category, categorySlug, iconBg, iconColor
- `<SimpleAdSlots position="top" />` after ToolHeader
- Client component
- `<SimpleAdSlots position="between" />`
- `<FAQ faqs={faqs} />` with minimum 5 Q&As
- `<SimpleAdSlots position="bottom" />`
- `<GlobalAds />`

### R4 - Build Quality
- TypeScript strict mode — no `any` types
- All imports must be valid
- SSG compatible (no dynamic server-only code in page.tsx)
- `npm run build` must pass with 0 errors
