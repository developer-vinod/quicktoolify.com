/**
 * Branded download filename generator for QuickToolify.
 *
 * Format: QuickToolify_[ToolName]_[OriginalName]_[Sequence].ext
 * Example: QuickToolify_ImageBGRemover_photo_001.png
 *
 * Sequence counter is stored in sessionStorage per tool so
 * multiple downloads in one session get 001, 002, 003...
 */

/** Map of tool slugs to short brand-friendly names */
const TOOL_NAMES: Record<string, string> = {
  'image-background-remover': 'ImageBGRemover',
  'pdf-to-word-converter':    'PDFtoWord',
  'word-to-pdf':              'WordtoPDF',
  'compress-pdf':             'CompressPDF',
  'merge-pdf':                'MergePDF',
  'split-pdf':                'SplitPDF',
  'unlock-pdf':               'UnlockPDF',
  'pdf-to-jpg':               'PDFtoJPG',
  'jpg-to-pdf':               'JPGtoPDF',
  'image-compressor':         'ImageCompressor',
  'image-resizer':            'ImageResizer',
  'image-cropper':            'ImageCropper',
  'jpg-to-png':               'JPGtoPNG',
  'png-to-jpg':               'PNGtoJPG',
  'add-watermark':            'AddWatermark',
  'json-formatter':           'JSONFormatter',
  'word-counter':             'WordCounter',
  'text-case-converter':      'CaseConverter',
  'video-compressor':         'VideoCompressor',
  'audio-trimmer':            'AudioTrimmer',
}

/**
 * Generate a branded filename.
 * @param toolSlug  e.g. "image-background-remover"
 * @param originalName  original file name e.g. "photo.jpg"
 * @param outputExt  output extension e.g. "png" (without dot)
 */
export function getBrandedFilename(
  toolSlug: string,
  originalName: string,
  outputExt: string
): string {
  const toolLabel = TOOL_NAMES[toolSlug] ?? slugToLabel(toolSlug)

  // Strip extension from original name, sanitize
  const baseName = originalName
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 30)

  // Sequence counter per tool per session
  const counterKey = `qt_dl_count_${toolSlug}`
  const count = parseInt(sessionStorage.getItem(counterKey) ?? '0') + 1
  sessionStorage.setItem(counterKey, String(count))
  const seq = String(count).padStart(3, '0')

  return `QuickToolify_${toolLabel}_${baseName}_${seq}.${outputExt}`
}

/** Trigger a browser download from a blob URL or data URL */
export function triggerDownload(url: string, filename: string): void {
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

/** Convert slug to PascalCase label fallback */
function slugToLabel(slug: string): string {
  return slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join('')
}
