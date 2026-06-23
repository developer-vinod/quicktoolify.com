# Tasks: Remaining 17 Tool Pages

- [-] 1. Build csv-to-json-converter-online tool page
  - Create `app/tools/csv-to-json-converter-online/page.tsx` with full SEO metadata (title: "CSV to JSON Converter Online — Free, Instant, No Signup | QuickToolify", description 150-160 chars, keywords), Open Graph, Twitter Card, canonical URL, robots config, 4 JSON-LD schemas (SoftwareApplication, FAQPage 5+ Q&As, HowTo 3-steps, BreadcrumbList: Home > Converter Tools > CSV to JSON Converter). Use ToolLayout, ToolHeader (category: "Converter Tools", categorySlug: "converter-tools", slug: "csv-to-json-converter-online", iconBg: "#f5f3ff", iconColor: "#7c3aed"), SimpleAdSlots top/between/bottom, CsvToJsonOnlineClient, FAQ, GlobalAds.
  - Create `app/tools/csv-to-json-converter-online/CsvToJsonOnlineClient.tsx` as 'use client' component with: textarea for CSV input, delimiter selector (comma/semicolon/tab/pipe), "first row is header" toggle, Convert button, JSON output textarea with copy button. Implement CSV parsing manually (no external lib). TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 2. Build epoch-converter tool page
  - Create `app/tools/epoch-converter/page.tsx` with full SEO metadata (title: "Epoch Converter — Unix Timestamp to Date Free Online | QuickToolify"), canonical: https://www.quicktoolify.com/tools/epoch-converter, 4 JSON-LD schemas, BreadcrumbList: Home > Calculator Tools > Epoch Converter. ToolHeader (category: "Calculator Tools", categorySlug: "calculator-tools", iconBg: "#dbeafe", iconColor: "#1d4ed8"). All required layout components.
  - Create `app/tools/epoch-converter/EpochConverterClient.tsx` as 'use client' with two panels: "Timestamp → Date" (number input → ISO/local/UTC output) and "Date → Timestamp" (datetime input → Unix seconds + ms). "Use Current Time" button, copy buttons. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 3. Build file-metadata-extractor tool page
  - Create `app/tools/file-metadata-extractor/page.tsx` with full SEO metadata (title: "File Metadata Extractor — View File Info Free Online | QuickToolify"), canonical: https://www.quicktoolify.com/tools/file-metadata-extractor, 4 JSON-LD schemas, BreadcrumbList: Home > File Tools > File Metadata Extractor. ToolHeader (category: "File Tools", categorySlug: "file-tools", iconBg: "#f3f4f6", iconColor: "#374151"). All required layout components.
  - Create `app/tools/file-metadata-extractor/FileMetadataExtractorClient.tsx` as 'use client' with drag & drop + click upload, displays filename/size/MIME/last-modified/extension, "Download as JSON" button. Pure client-side (File API). TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 4. Build ip-whois-lookup-advanced tool page
  - Create `app/tools/ip-whois-lookup-advanced/page.tsx` with full SEO metadata (title: "IP WHOIS Lookup Advanced — Free IP Address Info | QuickToolify"), canonical: https://www.quicktoolify.com/tools/ip-whois-lookup-advanced, 4 JSON-LD schemas, BreadcrumbList: Home > Network Tools > IP WHOIS Lookup. ToolHeader (category: "Network Tools", categorySlug: "network-tools", iconBg: "#d1fae5", iconColor: "#059669"). All required layout components.
  - Create `app/tools/ip-whois-lookup-advanced/IpWhoisLookupAdvancedClient.tsx` as 'use client' with IP input, "Use My IP" button (ipify.org), Lookup button, results (country/city/region/ISP/org/timezone/lat-lng/ASN) using https://ipapi.co/{ip}/json/, loading/error states. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 5. Build mp3-cutter-trimmer-online tool page
  - Create `app/tools/mp3-cutter-trimmer-online/page.tsx` with full SEO metadata (title: "MP3 Cutter & Trimmer Online — Cut Audio Free | QuickToolify"), canonical: https://www.quicktoolify.com/tools/mp3-cutter-trimmer-online, 4 JSON-LD schemas, BreadcrumbList: Home > Audio Tools > MP3 Cutter. ToolHeader (category: "Audio Tools", categorySlug: "audio-tools", iconBg: "#fce7f3", iconColor: "#db2777"). All required layout components.
  - Create `app/tools/mp3-cutter-trimmer-online/Mp3CutterTrimmerClient.tsx` as 'use client' with file upload (MP3/WAV/OGG/M4A), HTML5 audio player, start/end time inputs (mm:ss), Cut button using Web Audio API (decode → slice AudioBuffer → encode to WAV Blob), download button, shows file duration. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 6. Build number-base-converter tool page
  - Create `app/tools/number-base-converter/page.tsx` with full SEO metadata (title: "Number Base Converter — Binary, Octal, Hex, Decimal Free | QuickToolify"), canonical: https://www.quicktoolify.com/tools/number-base-converter, 4 JSON-LD schemas, BreadcrumbList: Home > Converter Tools > Number Base Converter. ToolHeader (category: "Converter Tools", categorySlug: "converter-tools", iconBg: "#f5f3ff", iconColor: "#7c3aed"). All required layout components.
  - Create `app/tools/number-base-converter/NumberBaseConverterClient.tsx` as 'use client' with number input, source base selector (binary/octal/decimal/hex), live conversion showing all 4 bases simultaneously, custom base input (2-36), copy button per result, validation errors. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 7. Build plagiarism-detector-pro tool page
  - Create `app/tools/plagiarism-detector-pro/page.tsx` with full SEO metadata (title: "Plagiarism Checker Advanced — Detect Duplicate Content Free | QuickToolify"), canonical: https://www.quicktoolify.com/tools/plagiarism-detector-pro, 4 JSON-LD schemas, BreadcrumbList: Home > Text Tools > Plagiarism Checker. ToolHeader (category: "Text Tools", categorySlug: "text-tools", iconBg: "#d1fae5", iconColor: "#10b981"). All required layout components.
  - Create `app/tools/plagiarism-detector-pro/PlagiarismDetectorProClient.tsx` as 'use client' with large textarea, Check button, internal similarity analysis (sentence deduplication + phrase repetition detection), results showing originality score %, repeated phrases, color-coded highlights, word count. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 8. Build qr-code-generator tool page
  - Create `app/tools/qr-code-generator/page.tsx` with full SEO metadata (title: "QR Code Generator — Create Free QR Codes Online | QuickToolify"), canonical: https://www.quicktoolify.com/tools/qr-code-generator, 4 JSON-LD schemas, BreadcrumbList: Home > File Tools > QR Code Generator. ToolHeader (category: "File Tools", categorySlug: "file-tools", iconBg: "#dbeafe", iconColor: "#0284c7"). All required layout components.
  - Create `app/tools/qr-code-generator/QrCodeGeneratorClient.tsx` as 'use client' with type selector (URL/Text/Email/Phone/WiFi/vCard), input fields per type, Generate button using qr-server API, foreground/background color pickers, size input, download PNG button. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 9. Build random-address-generator tool page
  - Create `app/tools/random-address-generator/page.tsx` with full SEO metadata (title: "Random Address Generator — Fake Address Free Online | QuickToolify"), canonical: https://www.quicktoolify.com/tools/random-address-generator, 4 JSON-LD schemas, BreadcrumbList: Home > Random Tools > Random Address Generator. ToolHeader (category: "Random Tools", categorySlug: "random-tools", iconBg: "#fef3c7", iconColor: "#d97706"). All required layout components.
  - Create `app/tools/random-address-generator/RandomAddressGeneratorClient.tsx` as 'use client' with country selector (US/UK/Canada/Australia), count selector (1-10), Generate button, address cards (street/city/state/zip/country using hardcoded realistic data arrays per country), copy per card + copy all. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 10. Build random-color-generator-palette tool page
  - Create `app/tools/random-color-generator-palette/page.tsx` with full SEO metadata (title: "Random Color Generator — Free Color Palette Online | QuickToolify"), canonical: https://www.quicktoolify.com/tools/random-color-generator-palette, 4 JSON-LD schemas, BreadcrumbList: Home > Random Tools > Random Color Generator. ToolHeader (category: "Random Tools", categorySlug: "random-tools", iconBg: "#fef3c7", iconColor: "#d97706"). All required layout components.
  - Create `app/tools/random-color-generator-palette/RandomColorPaletteClient.tsx` as 'use client' with count selector (1-10), format selector (HEX/RGB/HSL/All), Generate button, large color swatches grid with HEX+RGB+HSL values, copy per swatch, "Export as CSS variables" button. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 11. Build random-name-picker tool page
  - Create `app/tools/random-name-picker/page.tsx` with full SEO metadata (title: "Random Name Picker — Pick Random Names Free Online | QuickToolify"), canonical: https://www.quicktoolify.com/tools/random-name-picker, 4 JSON-LD schemas, BreadcrumbList: Home > Random Tools > Random Name Picker. ToolHeader (category: "Random Tools", categorySlug: "random-tools", iconBg: "#fef3c7", iconColor: "#d97706"). All required layout components.
  - Create `app/tools/random-name-picker/RandomNamePickerClient.tsx` as 'use client' with textarea (names one per line), number to pick (default 1), "remove picked" toggle, Pick button with animated CSS transition result reveal, history of picks, reset button. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 12. Build random-string-generator tool page
  - Create `app/tools/random-string-generator/page.tsx` with full SEO metadata (title: "Random String Generator — Generate Secure Strings Free | QuickToolify"), canonical: https://www.quicktoolify.com/tools/random-string-generator, 4 JSON-LD schemas, BreadcrumbList: Home > Random Tools > Random String Generator. ToolHeader (category: "Random Tools", categorySlug: "random-tools", iconBg: "#fef3c7", iconColor: "#d97706"). All required layout components.
  - Create `app/tools/random-string-generator/RandomStringGeneratorClient.tsx` as 'use client' with length input (1-500, default 16), count input (1-50, default 1), checkboxes (uppercase/lowercase/numbers/symbols), validation (at least one selected), Generate button using crypto.getRandomValues, results list with per-string copy, "Copy All" button. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 13. Build random-team-generator tool page
  - Create `app/tools/random-team-generator/page.tsx` with full SEO metadata (title: "Random Team Generator — Split into Teams Free Online | QuickToolify"), canonical: https://www.quicktoolify.com/tools/random-team-generator, 4 JSON-LD schemas, BreadcrumbList: Home > Random Tools > Random Team Generator. ToolHeader (category: "Random Tools", categorySlug: "random-tools", iconBg: "#fef3c7", iconColor: "#d97706"). All required layout components.
  - Create `app/tools/random-team-generator/RandomTeamGeneratorClient.tsx` as 'use client' with textarea (names one per line), number of teams selector (2-20), balanced/random toggle, Generate Teams button, team cards with numbered teams + member lists, Regenerate button, copy teams as text. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 14. Build screen-recording-tool tool page
  - Create `app/tools/screen-recording-tool/page.tsx` with full SEO metadata (title: "Screen Recording Tool — Record Screen Free Online | QuickToolify"), canonical: https://www.quicktoolify.com/tools/screen-recording-tool, 4 JSON-LD schemas, BreadcrumbList: Home > Video Tools > Screen Recording Tool. ToolHeader (category: "Video Tools", categorySlug: "video-tools", iconBg: "#cffafe", iconColor: "#0891b2"). All required layout components.
  - Create `app/tools/screen-recording-tool/ScreenRecordingToolClient.tsx` as 'use client' with browser support check (getDisplayMedia), microphone audio toggle, Start Recording button (navigator.mediaDevices.getDisplayMedia()), Stop Recording button, live preview video, recording duration timer, post-recording preview + download WebM, error handling for unsupported browsers/permission denied. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 15. Build video-reverser tool page
  - Create `app/tools/video-reverser/page.tsx` with full SEO metadata (title: "Video Reverser — Reverse Video Online Free | QuickToolify"), canonical: https://www.quicktoolify.com/tools/video-reverser, 4 JSON-LD schemas, BreadcrumbList: Home > Video Tools > Video Reverser. ToolHeader (category: "Video Tools", categorySlug: "video-tools", iconBg: "#cffafe", iconColor: "#0891b2"). All required layout components.
  - Create `app/tools/video-reverser/VideoReverserClient.tsx` as 'use client' with file upload (MP4/WebM/MOV, max 100MB noted), video preview player, Reverse Video button (Canvas API + MediaRecorder: draws frames in reverse order, records to Blob), processing progress indicator, download reversed video button, note about browser processing time. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 16. Build video-to-mp3-advanced tool page
  - Create `app/tools/video-to-mp3-advanced/page.tsx` with full SEO metadata (title: "Video to MP3 Converter Advanced — Extract Audio Free | QuickToolify"), canonical: https://www.quicktoolify.com/tools/video-to-mp3-advanced, 4 JSON-LD schemas, BreadcrumbList: Home > Audio Tools > Video to MP3 Advanced. ToolHeader (category: "Audio Tools", categorySlug: "audio-tools", iconBg: "#fce7f3", iconColor: "#db2777"). All required layout components.
  - Create `app/tools/video-to-mp3-advanced/VideoToMp3AdvancedClient.tsx` as 'use client' with file upload (MP4/WebM/MOV/AVI/MKV), video preview, bitrate selector (64/128/192/320 kbps), optional start/end time trim inputs, Extract Audio button (Web Audio API: decode → WAV Blob), download button, note that output is WAV (MP3 requires FFmpeg). TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_

- [~] 17. Build video-to-mp3-converter tool page
  - Create `app/tools/video-to-mp3-converter/page.tsx` with full SEO metadata (title: "Video to MP3 Converter — Extract Audio from Video Free | QuickToolify"), canonical: https://www.quicktoolify.com/tools/video-to-mp3-converter, 4 JSON-LD schemas, BreadcrumbList: Home > Video Tools > Video to MP3 Converter. ToolHeader (category: "Video Tools", categorySlug: "video-tools", iconBg: "#cffafe", iconColor: "#0891b2"). All required layout components.
  - Create `app/tools/video-to-mp3-converter/VideoToMp3ConverterClient.tsx` as 'use client' with file upload (MP4/WebM/MOV/AVI), video preview, quality selector (128/192/320 kbps), Convert to Audio button (Web Audio API → WAV Blob), download button. Clean simple UI. TypeScript strict, no `any`.
  - _Requirements: R1, R2, R3, R4_
