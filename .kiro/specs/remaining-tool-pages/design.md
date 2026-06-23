# Design: Remaining 17 Tool Pages

## Architecture

Each tool follows the established QuickToolify pattern:

```
app/tools/[slug]/
  page.tsx          — SSG page with metadata + JSON-LD schemas
  [Name]Client.tsx  — 'use client' interactive component
```

## Page Template Pattern

```tsx
// page.tsx
import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import [ToolName]Client from './[ToolName]Client'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/[slug]`

export const metadata: Metadata = { ... }

// JSON-LD schemas (SoftwareApplication, FAQPage, HowTo, BreadcrumbList)
const schemas = [...]

export default function ToolPage() {
  return (
    <>
      {schemas.map(s => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout>
        <ToolHeader ... />
        <SimpleAdSlots position="top" />
        <[ToolName]Client />
        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
      <GlobalAds />
    </>
  )
}
```

## Client Component Pattern

```tsx
// [ToolName]Client.tsx
'use client'
import { useState } from 'react'

export default function [ToolName]Client() {
  // State for inputs/outputs
  // Handle function
  // Return JSX with inputs, button, results
}
```

## Tool-Specific Designs

### csv-to-json-converter-online
- Textarea input for CSV data
- Paste/upload CSV
- Convert button → JSON output with copy button
- Options: delimiter selection, header row toggle

### epoch-converter
- Two-way: Unix timestamp ↔ Human-readable date
- Current time button
- Timezone selector
- Copy result button

### file-metadata-extractor
- File upload (drag & drop)
- Shows: name, size, type, last modified, MIME type
- Download metadata as JSON

### ip-whois-lookup-advanced
- Input: IP address or domain
- Shows: country, city, ISP, org, AS number, latitude/longitude
- Uses ipapi.co free API

### mp3-cutter-trimmer-online
- File upload for audio
- Start/end time inputs (mm:ss)
- Browser-based audio playback preview
- Note: actual cutting requires server-side FFmpeg (shows how-to instructions + links)

### number-base-converter
- Input number + source base (2/8/10/16)
- Shows conversions in all bases simultaneously
- Custom base input (2-36)

### plagiarism-detector-pro
- Textarea for text input
- Check button
- Shows similarity score, highlighted duplicate phrases
- Note: uses pattern-matching (no external API needed for basic version)

### qr-code-generator
- Input: URL, text, WiFi, vCard
- Type selector
- Generate → shows QR image via qr-server API
- Download PNG button

### random-address-generator
- Country selector (US, UK, CA, AU)
- Generate button
- Shows: street, city, state, zip, country
- Copy all / Copy individual fields

### random-color-generator-palette
- Count selector (1-10 colors)
- Format selector (HEX/RGB/HSL)
- Generate button → color swatches with codes
- Copy individual or export all

### random-name-picker
- Textarea: enter names (one per line)
- Optional: number of names to pick
- Spin animation → reveals winner(s)
- Copy result

### random-string-generator
- Length input
- Character set checkboxes (uppercase, lowercase, numbers, symbols)
- Count (generate multiple)
- Copy all button

### random-team-generator
- Names textarea (one per line)
- Number of teams input
- Generate → shows teams with members
- Reshuffle button

### screen-recording-tool
- Uses MediaDevices API (getDisplayMedia)
- Start/Stop recording buttons
- Preview/download recorded video
- Note: works in Chrome/Edge, shows browser compatibility

### video-reverser
- File upload
- Note: FFmpeg.wasm is heavy — shows instructions + links to alternatives
- Lightweight: use an API route or direct to processing page

### video-to-mp3-advanced
- File upload for video
- Quality selector (128/192/320 kbps)
- Note: uses API route or client-side approach with instructions

### video-to-mp3-converter
- File upload for video (MP4, WebM, MOV, AVI)
- Quality selector
- Convert button → download MP3
- Similar to video-to-mp3-advanced but simpler UI

## Category & Color Mapping

| Slug | Category Name | categorySlug | iconBg | iconColor |
|------|---------------|--------------|--------|-----------|
| csv-to-json-converter-online | Converter Tools | converter-tools | #f5f3ff | #7c3aed |
| epoch-converter | Calculator Tools | calculator-tools | #dbeafe | #1d4ed8 |
| file-metadata-extractor | File Tools | file-tools | #f3f4f6 | #374151 |
| ip-whois-lookup-advanced | Network Tools | network-tools | #d1fae5 | #059669 |
| mp3-cutter-trimmer-online | Audio Tools | audio-tools | #fce7f3 | #db2777 |
| number-base-converter | Converter Tools | converter-tools | #f5f3ff | #7c3aed |
| plagiarism-detector-pro | Text Tools | text-tools | #d1fae5 | #10b981 |
| qr-code-generator | File Tools | file-tools | #dbeafe | #0284c7 |
| random-address-generator | Random Tools | random-tools | #fef3c7 | #d97706 |
| random-color-generator-palette | Random Tools | random-tools | #fef3c7 | #d97706 |
| random-name-picker | Random Tools | random-tools | #fef3c7 | #d97706 |
| random-string-generator | Random Tools | random-tools | #fef3c7 | #d97706 |
| random-team-generator | Random Tools | random-tools | #fef3c7 | #d97706 |
| screen-recording-tool | Video Tools | video-tools | #cffafe | #0891b2 |
| video-reverser | Video Tools | video-tools | #cffafe | #0891b2 |
| video-to-mp3-advanced | Audio Tools | audio-tools | #fce7f3 | #db2777 |
| video-to-mp3-converter | Video Tools | video-tools | #cffafe | #0891b2 |
