/**
 * Shared tool icon resolver — used by ToolHeader, RelatedTools,
 * category pages, and anywhere a tool needs a unique icon.
 *
 * Pass the tool slug and desired stroke color.
 * Returns a unique SVG matched to the tool type.
 */
export function getToolIcon(slug: string, color: string, size = 24): React.ReactNode {
  const s = slug.toLowerCase()
  const w = size, h = size

  // ── PDF tools ──────────────────────────────────────────
  if (s.includes('pdf-to-word') || s.includes('pdf-to-doc'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/><path d="M16 13l2 2-2 2"/></svg>

  if (s.includes('word-to-pdf') || s.includes('doc-to-pdf'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><text x="6" y="18" fontSize="5" fontWeight="bold" fill={color}>PDF</text></svg>

  if (s.includes('compress-pdf') || s.includes('pdf-compress'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><polyline points="8 17 12 13 16 17"/><line x1="12" y1="13" x2="12" y2="21"/></svg>

  if (s.includes('merge-pdf') || s.includes('pdf-merge'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M9 3H5a2 2 0 00-2 2v4"/><path d="M15 3h4a2 2 0 012 2v4"/><path d="M9 21H5a2 2 0 01-2-2v-4"/><path d="M15 21h4a2 2 0 002-2v-4"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>

  if (s.includes('split-pdf') || s.includes('pdf-split'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><line x1="8" y1="12" x2="16" y2="12"/><polyline points="10 9 8 12 10 15"/><polyline points="14 9 16 12 14 15"/></svg>

  if (s.includes('unlock-pdf') || s.includes('pdf-unlock') || s.includes('pdf-password'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 019.9-1"/><circle cx="12" cy="16" r="1" fill={color} stroke="none"/></svg>

  if (s.includes('pdf-to-jpg') || s.includes('pdf-to-image'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><rect x="7" y="13" width="6" height="5" rx="1"/><circle cx="9" cy="15" r="0.5" fill={color} stroke="none"/></svg>

  if (s.includes('jpg-to-pdf') || s.includes('image-to-pdf'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill={color} stroke="none"/><path d="M21 15l-5-5L5 21"/><path d="M19 19h2v2"/></svg>

  if (s.includes('pdf-to-text') || s.includes('pdf-extract'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8M8 9h3"/></svg>

  if (s.includes('pdf'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M9 15h6M9 11h3"/></svg>

  // ── Image tools ────────────────────────────────────────
  if (s.includes('background-remover') || s.includes('remove-bg') || s.includes('bg-remover'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9l4-4 4 4 4-4 4 4"/><path d="M3 15l4 4 4-4 4 4 4-4"/></svg>

  if (s.includes('image-compress') || s.includes('compress-image') || s.includes('image-optimizer'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill={color} stroke="none"/><path d="M21 15l-5-5L5 21"/><polyline points="15 10 21 10 21 16"/></svg>

  if (s.includes('image-resize') || s.includes('resize-image'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>

  if (s.includes('image-crop') || s.includes('crop-image'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M6 2v14a2 2 0 002 2h14"/><path d="M18 22V8a2 2 0 00-2-2H2"/></svg>

  if (s.includes('watermark'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 15l3-8 3 8"/><path d="M9.5 11h5"/></svg>

  if (s.includes('jpg-to-png') || s.includes('png-to-jpg') || s.includes('webp') || s.includes('image-convert'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill={color} stroke="none"/><path d="M21 15l-5-5L5 21"/></svg>

  if (s.includes('image') || s.includes('photo') || s.includes('picture'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill={color} stroke="none"/><path d="M21 15l-5-5L5 21"/></svg>

  // ── Text tools ─────────────────────────────────────────
  if (s.includes('word-count') || s.includes('counter'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M4 6h16M4 10h16M4 14h10M4 18h6"/></svg>

  if (s.includes('case-convert') || s.includes('uppercase') || s.includes('lowercase') || s.includes('text-case'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>

  if (s.includes('lorem') || s.includes('placeholder'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M4 6h16M4 10h16M4 14h12M4 18h8"/></svg>

  if (s.includes('grammar') || s.includes('spell'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>

  if (s.includes('text-to-speech') || s.includes('tts'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 010 14.14"/><path d="M15.54 8.46a5 5 0 010 7.07"/></svg>

  if (s.includes('duplicate') || s.includes('remove-dup'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>

  if (s.includes('sort'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>

  // ── Developer tools ────────────────────────────────────
  if (s.includes('json'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>

  if (s.includes('sql'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>

  if (s.includes('url-encode') || s.includes('url-decode'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>

  if (s.includes('jwt'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/><circle cx="12" cy="16" r="1" fill={color} stroke="none"/></svg>

  if (s.includes('regex'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>

  if (s.includes('uuid'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 3l-4 4-4-4"/></svg>

  if (s.includes('hash') || s.includes('md5') || s.includes('sha'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>

  if (s.includes('base64'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>

  // ── SEO tools ──────────────────────────────────────────
  if (s.includes('meta-tag') || s.includes('meta'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>

  if (s.includes('serp') || s.includes('google-preview'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>

  if (s.includes('keyword'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M4 6h16M4 10h16M4 14h7"/><circle cx="17" cy="17" r="4"/><path d="M20 20l-1.5-1.5"/></svg>

  if (s.includes('sitemap'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="9" y="2" width="6" height="4" rx="1"/><rect x="2" y="18" width="6" height="4" rx="1"/><rect x="16" y="18" width="6" height="4" rx="1"/><path d="M12 6v4M12 10H5v8M12 10h7v8"/></svg>

  if (s.includes('robots'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/><circle cx="9" cy="14" r="1" fill={color} stroke="none"/><circle cx="15" cy="14" r="1" fill={color} stroke="none"/></svg>

  if (s.includes('backlink'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>

  if (s.includes('speed') || s.includes('page-speed'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>

  if (s.includes('ssl') || s.includes('https'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>

  if (s.includes('schema'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="12" y1="2" x2="12" y2="22"/></svg>

  if (s.includes('canonical'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>

  // ── Converter tools ────────────────────────────────────
  if (s.includes('currency'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v2m0 8v2m-4-6h8"/></svg>

  if (s.includes('unit'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/><path d="M9 12l2 2 4-4"/></svg>

  if (s.includes('timestamp') || s.includes('unix'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>

  if (s.includes('binary'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="4" y="4" width="4" height="4" rx="1"/><rect x="4" y="16" width="4" height="4" rx="1"/><path d="M14 4h2v4h-2zM14 16h2v4h-2z"/></svg>

  if (s.includes('html-to-markdown') || s.includes('markdown'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M4 6h16M4 12h8m-8 6h16"/><polyline points="15 9 18 12 15 15"/></svg>

  // ── Video tools ────────────────────────────────────────
  if (s.includes('video-to-gif') || s.includes('gif'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M10 10h4v4h-4z"/><path d="M14 10v4"/></svg>

  if (s.includes('video-trim') || s.includes('trim-video'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>

  if (s.includes('video'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>

  // ── Audio tools ────────────────────────────────────────
  if (s.includes('volume') || s.includes('boost'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/></svg>

  if (s.includes('audio'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>

  // ── Color tools ────────────────────────────────────────
  if (s.includes('contrast'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 010 20V2z" fill={color} stroke="none"/></svg>

  if (s.includes('palette'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8z"/><circle cx="6.5" cy="11.5" r="1.5" fill={color} stroke="none"/><circle cx="9.5" cy="7.5" r="1.5" fill={color} stroke="none"/></svg>

  if (s.includes('color'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="13.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="10.5" r="2.5"/><circle cx="8.5" cy="7.5" r="2.5"/><circle cx="6.5" cy="12.5" r="2.5"/><path d="M12 22a7 7 0 007-7c0-2.38-1.19-4.47-3-5.74V4a2 2 0 10-4 0v5.26C10.19 10.53 9 12.62 9 15a7 7 0 007 7z"/></svg>

  // ── Web tools ──────────────────────────────────────────
  if (s.includes('my-ip') || s.includes('what-is-my-ip'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>

  if (s.includes('dns'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>

  if (s.includes('http-status'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>

  // ── Random tools ───────────────────────────────────────
  if (s.includes('password'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/><circle cx="12" cy="16" r="1" fill={color} stroke="none"/></svg>

  if (s.includes('random-number') || s.includes('number-gen'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="2"/><circle cx="8" cy="8" r="1.5" fill={color} stroke="none"/><circle cx="16" cy="8" r="1.5" fill={color} stroke="none"/><circle cx="8" cy="16" r="1.5" fill={color} stroke="none"/><circle cx="16" cy="16" r="1.5" fill={color} stroke="none"/><circle cx="12" cy="12" r="1.5" fill={color} stroke="none"/></svg>

  if (s.includes('coin'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>

  if (s.includes('name-picker') || s.includes('random-name'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>

  // ── AI Writer tools ────────────────────────────────────
  if (s.includes('summariz'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M4 6h16M4 10h16M4 14h10M4 18h6"/><circle cx="20" cy="17" r="3"/></svg>

  if (s.includes('rewrite') || s.includes('paraphrase'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>

  if (s.includes('grammar'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>

  if (s.includes('blog'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>

  if (s.includes('ai-content') || s.includes('content-gen') || s.includes('ai-writer'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>

  // ── Excel / File tools ─────────────────────────────────
  if (s.includes('excel') || s.includes('csv') || s.includes('spreadsheet'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h2l2 4 2-4h2"/></svg>

  if (s.includes('zip') || s.includes('compress-file') || s.includes('file-compress'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/><line x1="12" y1="11" x2="12" y2="17"/><polyline points="9 14 12 17 15 14"/></svg>

  if (s.includes('archive') || s.includes('extract') || s.includes('rar'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/><polyline points="9 10 12 7 15 10"/><line x1="12" y1="7" x2="12" y2="17"/></svg>

  // ── Date/Time tools ────────────────────────────────────
  if (s.includes('timezone'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/><line x1="2" y1="12" x2="22" y2="12"/></svg>

  if (s.includes('date'))
    return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>

  // ── Default fallback ───────────────────────────────────
  return <svg width={w} height={h} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M9 15h6M9 11h3"/></svg>
}
