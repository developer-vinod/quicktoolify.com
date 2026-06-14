'use client'
import { useState, useCallback, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

/* ─── Types ───────────────────────────────────────── */
type CropBox   = { x: number; y: number; w: number; h: number }
type DragMode  = 'none'|'move'|'nw'|'ne'|'sw'|'se'|'n'|'s'|'e'|'w'|'new'
type AspectKey = 'free'|'1:1'|'4:3'|'3:2'|'16:9'|'9:16'|'3:4'|'2:3'

const ACCENT = '#0891b2'
const HANDLE  = 12

/* ─── Aspect ratios ─────────────────────────────── */
const ASPECT_RATIOS: { key: AspectKey; label: string; ratio: number|null; pw: number; ph: number }[] = [
  { key: 'free', label: 'Free',  ratio: null, pw: 28, ph: 22 },
  { key: '1:1',  label: '1 : 1', ratio: 1,    pw: 24, ph: 24 },
  { key: '4:3',  label: '4 : 3', ratio: 4/3,  pw: 32, ph: 24 },
  { key: '3:2',  label: '3 : 2', ratio: 3/2,  pw: 30, ph: 20 },
  { key: '16:9', label: '16:9',  ratio: 16/9, pw: 36, ph: 20 },
  { key: '9:16', label: '9:16',  ratio: 9/16, pw: 18, ph: 32 },
  { key: '3:4',  label: '3 : 4', ratio: 3/4,  pw: 21, ph: 28 },
  { key: '2:3',  label: '2 : 3', ratio: 2/3,  pw: 18, ph: 27 },
]

/* ─── Social presets ────────────────────────────── */
const SOCIAL_PRESETS = [
  { label: 'Instagram Post',    w: 1080, h: 1080, icon: '📸', ratio: 1 },
  { label: 'Instagram Story',   w: 1080, h: 1920, icon: '📱', ratio: 9/16 },
  { label: 'Facebook Cover',    w: 851,  h: 315,  icon: '👥', ratio: 851/315 },
  { label: 'YouTube Thumbnail', w: 1280, h: 720,  icon: '▶️', ratio: 16/9 },
  { label: 'LinkedIn Profile',  w: 400,  h: 400,  icon: '💼', ratio: 1 },
  { label: 'Twitter Header',    w: 1500, h: 500,  icon: '🐦', ratio: 3 },
  { label: 'Passport Photo',    w: 413,  h: 531,  icon: '🪪', ratio: 413/531 },
  { label: 'WhatsApp DP',       w: 500,  h: 500,  icon: '💬', ratio: 1 },
]

/* ─── Helpers ───────────────────────────────────── */
function clamp(v: number, min: number, max: number) { return Math.max(min, Math.min(max, v)) }

function clampCrop(c: CropBox, ar: number|null, dW: number, dH: number): CropBox {
  let { x, y, w, h } = c
  if (w < 5) w = 5
  if (h < 5) h = 5
  if (ar) h = w / ar
  x = clamp(x, 0, dW - w)
  y = clamp(y, 0, dH - h)
  if (x + w > dW) { w = dW - x; if (ar) h = w / ar }
  if (y + h > dH) { h = dH - y; if (ar) w = h * ar; x = clamp(x, 0, dW - w) }
  return { x, y, w, h }
}

/* ====================================================
   COMPONENT
==================================================== */
export default function ImageCropperClient() {
  const router = useRouter()

  const [isDragOver,  setIsDragOver]  = useState(false)
  const [imgSrc,      setImgSrc]      = useState<string|null>(null)
  const [imgFile,     setImgFile]     = useState<File|null>(null)
  const [naturalW,    setNaturalW]    = useState(0)
  const [naturalH,    setNaturalH]    = useState(0)
  const [displayW,    setDisplayW]    = useState(0)
  const [displayH,    setDisplayH]    = useState(0)
  const [crop,        setCrop]        = useState<CropBox>({ x:0, y:0, w:0, h:0 })
  const [aspectKey,   setAspectKey]   = useState<AspectKey>('free')
  const [customW,     setCustomW]     = useState('')
  const [customH,     setCustomH]     = useState('')
  const [outputFmt,   setOutputFmt]   = useState<'jpg'|'png'>('jpg')
  const [quality,     setQuality]     = useState(95)
  const [activeTab,   setActiveTab]   = useState<'ratio'|'social'|'custom'>('ratio')
  const [error,       setError]       = useState<string|null>(null)
  const [isLoading,   setIsLoading]   = useState(false)
  const [cursor,      setCursor]      = useState('crosshair')

  const imgRef    = useRef<HTMLImageElement>(null)
  const inputRef  = useRef<HTMLInputElement>(null)
  const wrapRef   = useRef<HTMLDivElement>(null)
  const dragState = useRef<{ mode: DragMode; startX: number; startY: number; origCrop: CropBox }>({
    mode: 'none', startX: 0, startY: 0, origCrop: { x:0, y:0, w:0, h:0 },
  })

  /* scale: display → natural */
  const sx = displayW > 0 && naturalW > 0 ? naturalW / displayW : 1
  const sy = displayH > 0 && naturalH > 0 ? naturalH / displayH : 1
  const nc = {
    x: Math.round(crop.x * sx),
    y: Math.round(crop.y * sy),
    w: Math.round(crop.w * sx),
    h: Math.round(crop.h * sy),
  }

  /* ── File load ── */
  const handleFile = useCallback((f: File) => {
    if (!['image/jpeg','image/jpg','image/png','image/webp'].includes(f.type)) {
      setError('Please upload a JPG, PNG or WebP image.'); return
    }
    if (f.size > 20 * 1024 * 1024) { setError('Max file size is 20MB.'); return }
    setError(null)
    setImgFile(f)
    setImgSrc(URL.createObjectURL(f))
  }, [])

  /* ── Image onLoad ── */
  const onImgLoad = () => {
    const img = imgRef.current
    if (!img) return
    const nW = img.naturalWidth, nH = img.naturalHeight
    setNaturalW(nW); setNaturalH(nH)
    requestAnimationFrame(() => {
      const dW = img.offsetWidth  || wrapRef.current?.offsetWidth  || 600
      const dH = img.offsetHeight || (dW * nH / nW) || 400
      setDisplayW(dW); setDisplayH(dH)
      const cw = dW * 0.8, ch = dH * 0.8
      setCrop({ x: (dW - cw) / 2, y: (dH - ch) / 2, w: cw, h: ch })
      setAspectKey('free')
    })
  }

  /* ── Pointer helpers ── */
  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    if ('touches' in e) return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top }
    return { x: (e as React.MouseEvent).clientX - rect.left, y: (e as React.MouseEvent).clientY - rect.top }
  }

  const hitTest = (mx: number, my: number): DragMode => {
    const { x, y, w, h } = crop
    const hs = HANDLE
    if (Math.abs(mx - x) < hs     && Math.abs(my - y) < hs)       return 'nw'
    if (Math.abs(mx - (x+w)) < hs && Math.abs(my - y) < hs)       return 'ne'
    if (Math.abs(mx - x) < hs     && Math.abs(my - (y+h)) < hs)   return 'sw'
    if (Math.abs(mx - (x+w)) < hs && Math.abs(my - (y+h)) < hs)   return 'se'
    if (Math.abs(mx - x) < hs     && my > y && my < y + h)         return 'w'
    if (Math.abs(mx - (x+w)) < hs && my > y && my < y + h)         return 'e'
    if (Math.abs(my - y) < hs     && mx > x && mx < x + w)         return 'n'
    if (Math.abs(my - (y+h)) < hs && mx > x && mx < x + w)         return 's'
    if (mx > x && mx < x + w && my > y && my < y + h)              return 'move'
    return 'none'
  }

  const CURSOR_MAP: Record<DragMode, string> = {
    none: 'crosshair', new: 'crosshair', move: 'move',
    nw: 'nw-resize', ne: 'ne-resize', sw: 'sw-resize', se: 'se-resize',
    n: 'n-resize', s: 's-resize', e: 'e-resize', w: 'w-resize',
  }

  const onPointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    const { x: mx, y: my } = getPos(e)
    const hit = hitTest(mx, my)
    if (hit === 'none') {
      dragState.current = { mode: 'new', startX: mx, startY: my, origCrop: { x: mx, y: my, w: 0, h: 0 } }
      setCrop({ x: mx, y: my, w: 0, h: 0 })
    } else {
      dragState.current = { mode: hit, startX: mx, startY: my, origCrop: { ...crop } }
    }
  }

  const onPointerMove = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    const { mode, startX, startY, origCrop } = dragState.current
    const { x: mx, y: my } = getPos(e)
    const dx = mx - startX, dy = my - startY
    const ar = ASPECT_RATIOS.find(a => a.key === aspectKey)?.ratio ?? null

    if (mode === 'none') { setCursor(CURSOR_MAP[hitTest(mx, my)]); return }

    let { x, y, w, h } = origCrop
    switch (mode) {
      case 'new':  x = Math.min(mx, startX); y = Math.min(my, startY); w = Math.abs(mx - startX); h = ar ? w / ar : Math.abs(my - startY); break
      case 'move': x += dx; y += dy; break
      case 'se':   w += dx; h = ar ? w / ar : h + dy; break
      case 'sw':   x += dx; w -= dx; h = ar ? w / ar : h + dy; break
      case 'ne':   w += dx; y = ar ? origCrop.y - (w / ar - origCrop.h) : origCrop.y + dy; h = ar ? w / ar : h - dy; break
      case 'nw':   x += dx; y += dy; w -= dx; h = ar ? w / ar : h - dy; break
      case 'e':    w += dx; if (ar) h = w / ar; break
      case 'w':    x += dx; w -= dx; if (ar) h = w / ar; break
      case 's':    h += dy; if (ar) w = h * ar; break
      case 'n':    y += dy; h -= dy; if (ar) w = h * ar; break
    }
    setCrop(clampCrop({ x, y, w: Math.abs(w), h: Math.abs(h) }, ar, displayW, displayH))
  }

  const onPointerUp = () => { dragState.current.mode = 'none' }

  /* ── Aspect ratio ── */
  const applyAspect = (key: AspectKey) => {
    setAspectKey(key)
    const ar = ASPECT_RATIOS.find(a => a.key === key)?.ratio ?? null
    if (ar && crop.w > 0) setCrop(c => clampCrop({ ...c, h: c.w / ar }, ar, displayW, displayH))
  }

  /* ── Social preset ── */
  const applySocial = (p: typeof SOCIAL_PRESETS[0]) => {
    const ar = p.w / p.h
    const dw = Math.min(displayW * 0.88, p.w / sx)
    const dh = dw / ar
    setCrop(clampCrop({ x: (displayW - dw) / 2, y: Math.max(0, (displayH - dh) / 2), w: dw, h: dh }, ar, displayW, displayH))
    setCustomW(String(p.w)); setCustomH(String(p.h))
  }

  /* ── Custom size ── */
  const applyCustom = () => {
    const cw = parseInt(customW), ch = parseInt(customH)
    if (!cw || !ch || cw < 1 || ch < 1) return
    const dw = cw / sx, dh = ch / sy
    setCrop(clampCrop({ x: (displayW - dw) / 2, y: (displayH - dh) / 2, w: dw, h: dh }, null, displayW, displayH))
    setAspectKey('free')
  }

  /* ── CROP → Processing page (for ads) ── */
  const handleCropAndGo = () => {
    if (!imgFile || !imgSrc || nc.w < 2 || nc.h < 2) return
    setIsLoading(true)

    const reader = new FileReader()
    reader.onload = () => {
      /* Save original file + crop coordinates to sessionStorage */
      sessionStorage.setItem('qt_file_data',   reader.result as string)
      sessionStorage.setItem('qt_file_name',   imgFile.name)
      sessionStorage.setItem('qt_file_size',   String(imgFile.size))
      sessionStorage.setItem('qt_file_type',   imgFile.type)
      sessionStorage.setItem('qt_tool_name',   'Image Cropper')
      sessionStorage.setItem('qt_tool_slug',   'image-cropper')
      sessionStorage.setItem('qt_output_ext',  outputFmt)
      sessionStorage.setItem('qt_quality',     String(quality))
      sessionStorage.setItem('qt_tool_path',   '/tools/image-cropper')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      /* Crop area in natural px — processing page uses these */
      sessionStorage.setItem('qt_crop_x',  String(nc.x))
      sessionStorage.setItem('qt_crop_y',  String(nc.y))
      sessionStorage.setItem('qt_crop_w',  String(nc.w))
      sessionStorage.setItem('qt_crop_h',  String(nc.h))
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      router.push('/tools/processing')
    }
    reader.readAsDataURL(imgFile)
  }

  /* ── Reset ── */
  const reset = () => {
    setImgSrc(null); setImgFile(null); setError(null); setIsLoading(false)
    setNaturalW(0); setNaturalH(0); setDisplayW(0); setDisplayH(0)
    setCrop({ x:0, y:0, w:0, h:0 })
    if (inputRef.current) inputRef.current.value = ''
  }

  /* =============== DROPZONE =============== */
  if (!imgSrc) {
    return (
      <section className="uploader-section" aria-label="Image Cropper">
        <div
          className={`imc-dropzone ${isDragOver ? 'imc-dropzone-active' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={e => { e.preventDefault(); setIsDragOver(false); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]) }}
          onClick={() => inputRef.current?.click()}
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        >
          <div className="imc-drop-icon" aria-hidden="true">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="1.4">
              <rect x="2" y="2" width="20" height="20" rx="3"/>
              <path d="M7 14l3-4 3 4 2-2 3 4"/>
              <circle cx="8.5" cy="8.5" r="1.5" fill={ACCENT} stroke="none"/>
            </svg>
          </div>
          <h2 className="imc-drop-title">{isDragOver ? '🖼️ Drop your image!' : 'Upload Image to Crop'}</h2>
          <p className="imc-drop-sub">Drag & drop or click — JPG, PNG, WebP · Max 20MB</p>
          <div className="imc-feature-chips">
            {['✂️ Drag to Crop', '📐 Aspect Ratio Lock', '📏 Custom px Size', '📱 Social Media Presets', '👁️ Live Preview'].map((f, i) => (
              <span key={i} className="imc-chip">{f}</span>
            ))}
          </div>
          <input ref={inputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp"
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="uploader-input" id="imc-upload" />
          <label htmlFor="imc-upload" className="imc-choose-btn" onClick={e => e.stopPropagation()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Choose Image to Crop
          </label>
          <p style={{ fontSize:'0.73rem', color:'#94a3b8', margin:0 }}>JPG, PNG, WebP · 100% Free · No Upload to Server</p>
        </div>
        {error && <p className="uploader-error" role="alert">{error}</p>}
        <TrustBadges />
      </section>
    )
  }

  /* =============== CROP UI =============== */
  return (
    <section className="uploader-section imc-tool-section" aria-label="Image Cropper Tool">
      <div className="imc-layout">

        {/* === LEFT — Canvas === */}
        <div className="imc-canvas-col">
          <div className="imc-canvas-header">
            <span className="imc-canvas-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2">
                <polyline points="6 2 6 18 22 18"/><polyline points="2 6 18 6"/>
              </svg>
              Drag handles to crop · Click & drag to new crop
            </span>
            <span className="imc-dim-badge">{naturalW} × {naturalH} px</span>
          </div>

          {/* Crop container */}
          <div
            ref={wrapRef}
            className="imc-crop-container"
            style={{ cursor }}
            onMouseDown={onPointerDown}
            onMouseMove={onPointerMove}
            onMouseUp={onPointerUp}
            onMouseLeave={onPointerUp}
            onTouchStart={onPointerDown}
            onTouchMove={onPointerMove}
            onTouchEnd={onPointerUp}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              src={imgSrc}
              alt="Image to crop"
              className="imc-bg-img"
              onLoad={onImgLoad}
              draggable={false}
            />

            {/* Dark overlay + crop border */}
            {crop.w > 2 && displayW > 0 && (
              <svg
                width={displayW} height={displayH}
                style={{ position:'absolute', top:0, left:0, pointerEvents:'none' }}
              >
                <defs>
                  <mask id="cMask">
                    <rect width="100%" height="100%" fill="white"/>
                    <rect x={crop.x} y={crop.y} width={crop.w} height={crop.h} fill="black"/>
                  </mask>
                </defs>
                <rect width="100%" height="100%" fill="rgba(0,0,0,0.5)" mask="url(#cMask)"/>
                <rect x={crop.x} y={crop.y} width={crop.w} height={crop.h} fill="none" stroke="#0891b2" strokeWidth="1.5"/>
                {/* Rule of thirds */}
                <line x1={crop.x + crop.w/3}   y1={crop.y}        x2={crop.x + crop.w/3}   y2={crop.y + crop.h} stroke="rgba(255,255,255,0.35)" strokeWidth="1"/>
                <line x1={crop.x + 2*crop.w/3} y1={crop.y}        x2={crop.x + 2*crop.w/3} y2={crop.y + crop.h} stroke="rgba(255,255,255,0.35)" strokeWidth="1"/>
                <line x1={crop.x}              y1={crop.y + crop.h/3}   x2={crop.x + crop.w} y2={crop.y + crop.h/3}   stroke="rgba(255,255,255,0.35)" strokeWidth="1"/>
                <line x1={crop.x}              y1={crop.y + 2*crop.h/3} x2={crop.x + crop.w} y2={crop.y + 2*crop.h/3} stroke="rgba(255,255,255,0.35)" strokeWidth="1"/>
              </svg>
            )}

            {/* Corner & edge handles */}
            {crop.w > 2 && (
              <>
                {[
                  { l: crop.x-6,         t: crop.y-6,         c:'nw-resize' },
                  { l: crop.x+crop.w-6,  t: crop.y-6,         c:'ne-resize' },
                  { l: crop.x-6,         t: crop.y+crop.h-6,  c:'sw-resize' },
                  { l: crop.x+crop.w-6,  t: crop.y+crop.h-6,  c:'se-resize' },
                ].map((h, i) => (
                  <div key={i} className="imc-corner-handle" style={{ left:h.l, top:h.t, cursor:h.c }}/>
                ))}
                {[
                  { l: crop.x+crop.w/2-16, t: crop.y-4,           c:'n-resize',  cls:'imc-edge-h' },
                  { l: crop.x+crop.w/2-16, t: crop.y+crop.h-4,    c:'s-resize',  cls:'imc-edge-h' },
                  { l: crop.x-4,           t: crop.y+crop.h/2-16, c:'w-resize',  cls:'imc-edge-v' },
                  { l: crop.x+crop.w-4,    t: crop.y+crop.h/2-16, c:'e-resize',  cls:'imc-edge-v' },
                ].map((h, i) => (
                  <div key={i} className={`imc-edge-handle ${h.cls}`} style={{ left:h.l, top:h.t, cursor:h.c }}/>
                ))}
                <div className="imc-size-badge" style={{ left: crop.x + crop.w/2, top: crop.y + crop.h - 22 }}>
                  {nc.w} × {nc.h}
                </div>
              </>
            )}
          </div>

          {/* Format + Quality + New Image */}
          <div className="imc-output-row">
            <div className="imc-output-group">
              <label className="imc-output-label">Format</label>
              <div className="imc-fmt-btns">
                {(['jpg','png'] as const).map(f => (
                  <button key={f} className={`imc-fmt-btn ${outputFmt===f?'imc-fmt-active':''}`}
                    onClick={() => setOutputFmt(f)}>{f.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            {outputFmt === 'jpg' && (
              <div className="imc-output-group" style={{ flex:1, gap:'0.6rem' }}>
                <label className="imc-output-label">Quality <strong>{quality}%</strong></label>
                <input type="range" min="60" max="100" step="5" value={quality}
                  onChange={e => setQuality(Number(e.target.value))}
                  className="rs-pct-slider"
                  style={{ '--pct': `${(quality-60)/40*100}%` } as React.CSSProperties}
                />
              </div>
            )}
            <button className="imc-reset-btn" onClick={reset}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
              </svg>
              New Image
            </button>
          </div>
        </div>

        {/* === RIGHT — Controls === */}
        <div className="imc-controls-col">

          {/* Tabs */}
          <div className="imc-tabs" role="tablist">
            {(['ratio','social','custom'] as const).map((t) => (
              <button key={t} role="tab" aria-selected={activeTab===t}
                className={`imc-tab ${activeTab===t?'imc-tab-active':''}`}
                onClick={() => setActiveTab(t)}>
                {t === 'ratio' ? 'Ratio' : t === 'social' ? 'Social Media' : 'Custom px'}
              </button>
            ))}
          </div>

          {/* ── Ratio tab ── */}
          {activeTab === 'ratio' && (
            <div className="imc-ratio-grid">
              {ASPECT_RATIOS.map(ar => (
                <button key={ar.key}
                  className={`imc-ratio-btn ${aspectKey===ar.key?'imc-ratio-active':''}`}
                  onClick={() => applyAspect(ar.key)}>
                  <div className="imc-ratio-preview" style={{ width:ar.pw, height:ar.ph }}/>
                  <span>{ar.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* ── Social tab ── */}
          {activeTab === 'social' && (
            <div className="imc-social-list">
              {SOCIAL_PRESETS.map((p, i) => (
                <button key={i} className="imc-social-btn" onClick={() => applySocial(p)}>
                  <span className="imc-social-icon">{p.icon}</span>
                  <div>
                    <p className="imc-social-name">{p.label}</p>
                    <p className="imc-social-dim">{p.w}×{p.h}px</p>
                  </div>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              ))}
            </div>
          )}

          {/* ── Custom tab ── */}
          {activeTab === 'custom' && (
            <div className="imc-custom-inputs">
              <p className="imc-custom-hint">Set exact output dimensions in pixels</p>
              <div className="imc-custom-row">
                <div className="imc-custom-field">
                  <label>Width (px)</label>
                  <input type="number" min="1" placeholder={String(naturalW)}
                    value={customW} onChange={e => setCustomW(e.target.value)}
                    className="imc-custom-input"/>
                </div>
                <span className="imc-custom-x">×</span>
                <div className="imc-custom-field">
                  <label>Height (px)</label>
                  <input type="number" min="1" placeholder={String(naturalH)}
                    value={customH} onChange={e => setCustomH(e.target.value)}
                    className="imc-custom-input"/>
                </div>
              </div>
              <button className="imc-apply-btn" onClick={applyCustom}>Apply Size →</button>
              <div className="imc-common-sizes">
                <p>Quick sizes:</p>
                <div className="imc-size-btns">
                  {[['400×400','400','400'],['800×600','800','600'],['1080×1080','1080','1080'],
                    ['1280×720','1280','720'],['1920×1080','1920','1080'],['Passport 413×531','413','531'],
                  ].map(([l,w,h]) => (
                    <button key={l} className="imc-size-quick" onClick={() => {
                      setCustomW(w); setCustomH(h)
                      setCrop(clampCrop({ x:(displayW-parseInt(w)/sx)/2, y:(displayH-parseInt(h)/sy)/2, w:parseInt(w)/sx, h:parseInt(h)/sy }, null, displayW, displayH))
                    }}>{l}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Crop info */}
          <div className="imc-crop-info">
            <div className="imc-ci-row">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
              </svg>
              <span>Crop size:</span>
              <strong>{nc.w > 0 ? `${nc.w} × ${nc.h} px` : 'Select area'}</strong>
            </div>
            <div className="imc-ci-row">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>Output:</span>
              <strong>{outputFmt.toUpperCase()}{outputFmt==='jpg'?` · ${quality}%`:' · Lossless'}</strong>
            </div>
          </div>

          {/* ── MAIN CROP BUTTON → goes to processing page ── */}
          <button
            className="imc-crop-btn"
            onClick={handleCropAndGo}
            disabled={nc.w < 2 || nc.h < 2 || isLoading}
          >
            {isLoading ? (
              <>
                <span className="wpc-btn-spinner" aria-hidden="true"/>
                Preparing...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 2 6 18 22 18"/><polyline points="2 6 18 6"/>
                </svg>
                ✂️ Crop Image
                {nc.w > 0 ? ` — ${nc.w}×${nc.h}px` : ''}
              </>
            )}
          </button>

          {/* Live preview (canvas) */}
          {crop.w > 10 && imgSrc && displayW > 0 && (
            <LivePreview imgSrc={imgSrc} crop={crop} sx={sx} sy={sy} outputFmt={outputFmt}/>
          )}
        </div>
      </div>

      <TrustBadges />
    </section>
  )
}

/* ─── Live Preview ──────────────────────────── */
function LivePreview({ imgSrc, crop, sx, sy, outputFmt }: {
  imgSrc: string; crop: CropBox; sx: number; sy: number; outputFmt: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const img = new Image()
    img.onload = () => {
      const nw = Math.max(1, Math.round(crop.w * sx))
      const nh = Math.max(1, Math.round(crop.h * sy))
      const nx = Math.round(crop.x * sx)
      const ny = Math.round(crop.y * sy)
      canvas.width = nw; canvas.height = nh
      if (outputFmt === 'jpg') { ctx.fillStyle = '#fff'; ctx.fillRect(0,0,nw,nh) }
      ctx.drawImage(img, nx, ny, nw, nh, 0, 0, nw, nh)
    }
    img.src = imgSrc
  }, [imgSrc, crop, sx, sy, outputFmt])

  return (
    <div className="imc-preview-card">
      <p className="imc-preview-title">👁️ Live Preview</p>
      <div className="imc-preview-img-wrap">
        <canvas ref={canvasRef} className="imc-preview-img" style={{ display:'block' }}/>
      </div>
    </div>
  )
}

/* ─── Trust Badges ──────────────────────────── */
function TrustBadges() {
  return (
    <div className="uploader-trust-row">
      <div className="uploader-trust-item">
        <div className="uti-icon uti-green">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <div><p className="uti-title">100% Private</p><p className="uti-desc">Image never uploaded to server</p></div>
      </div>
      <div className="uploader-trust-item">
        <div className="uti-icon" style={{ background:'#cffafe' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0891b2" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>
          </svg>
        </div>
        <div><p className="uti-title">Live Preview</p><p className="uti-desc">See crop before processing</p></div>
      </div>
      <div className="uploader-trust-item">
        <div className="uti-icon uti-red">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
          </svg>
        </div>
        <div><p className="uti-title">Zero Quality Loss</p><p className="uti-desc">Full resolution pixel-perfect crop</p></div>
      </div>
    </div>
  )
}
