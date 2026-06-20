# Unicode Replacement Character Fix - Commit Guide

## Summary
Fixed invalid Unicode replacement characters (U+FFFD / `�`) across 13 tool pages under `app/tools/`. All instances replaced with em-dashes (`—`) or multiplication signs (`×`) for dimensions. Files saved as valid UTF-8.

## Files Fixed
- app/tools/heic-to-jpg/page.tsx
- app/tools/image-background-remover/page.tsx
- app/tools/image-cropper/page.tsx
- app/tools/image-to-pdf/page.tsx
- app/tools/jpg-to-png/page.tsx
- app/tools/merge-pdf/page.tsx
- app/tools/pdf-compressor/page.tsx
- app/tools/pdf-page-remover/page.tsx
- app/tools/pdf-to-image/page.tsx
- app/tools/png-to-jpg/page.tsx
- app/tools/split-pdf/page.tsx
- app/tools/video-to-mp3/page.tsx
- app/tools/word-to-pdf/page.tsx

## Changes Made
- `�` between digits → `×` (e.g., `1080×1080`, `35×45mm`)
- Standalone `�` → `—` (em-dash)
- All files encoded as UTF-8

## Git Commands

### 1. Stage files
```bash
git add app/tools/*/page.tsx scripts/fix_replacement_chars.js
```

### 2. Commit changes
```bash
git commit -m "fix: Replace invalid Unicode replacement chars (U+FFFD) with proper punctuation

- Replace dimension separators (e.g., 1080×1080) with multiplication sign
- Replace standalone replacement chars with em-dashes
- Ensure all files saved as valid UTF-8
- Fixes display issues on all 13 tool pages

Files affected:
- app/tools/{heic-to-jpg,image-background-remover,image-cropper,image-to-pdf,jpg-to-png,merge-pdf,pdf-compressor,pdf-page-remover,pdf-to-image,png-to-jpg,split-pdf,video-to-mp3,word-to-pdf}/page.tsx
- scripts/fix_replacement_chars.js (utility script)"
```

### 3. Push to GitHub
```bash
git push origin main
```
(Replace `main` with your default branch if different: `master`, `develop`, etc.)

### 4. Verify Push
```bash
git log --oneline -1
```

---

## Automation Script
**Location**: `scripts/fix_replacement_chars.js`

This Node.js script automates the fix process for future use:
- Scans `app/` directory recursively
- Targets `.ts`, `.tsx`, `.js`, `.jsx`, `.md`, `.json` files
- Replaces U+FFFD and `�` characters with appropriate punctuation
- Preserves UTF-8 encoding
- Skips `.next/`, `node_modules/`, `dist/` folders

Run anytime:
```bash
node scripts/fix_replacement_chars.js
```
