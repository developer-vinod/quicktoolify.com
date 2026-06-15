'use client'
import { useState, useRef } from 'react'

const ACCENT = '#ec4899'

const ART_STYLES = [
  { label: 'Oil Painting',       emoji: '🎨', suffix: ', oil painting on canvas, museum quality, classical art, detailed brushwork, fine art' },
  { label: 'Watercolor',         emoji: '💧', suffix: ', soft watercolor painting, delicate washes, artistic, flowing colors' },
  { label: 'Impressionist',      emoji: '🌅', suffix: ', impressionist painting style, monet, loose brushstrokes, vibrant colors' },
  { label: 'Abstract Art',       emoji: '🌀', suffix: ', abstract art, modern, geometric shapes, bold colors, kandinsky style' },
  { label: 'Pop Art',            emoji: '⚡', suffix: ', pop art style, andy warhol, bold outlines, bright colors, halftone dots' },
  { label: 'Surrealist',         emoji: '🌙', suffix: ', surrealist art, dali inspired, dreamlike, fantastical, detailed' },
  { label: 'Fantasy Art',        emoji: '✨', suffix: ', fantasy art, epic, magical, highly detailed, artstation quality' },
  { label: 'Pencil Sketch',      emoji: '✏️', suffix: ', detailed pencil sketch, graphite drawing, hatching, fine linework' },
  { label: 'Ink Drawing',        emoji: '🖊️', suffix: ', ink illustration, bold lines, high contrast, manga style' },
  { label: 'Pixel Art',          emoji: '🕹️', suffix: ', pixel art, 16-bit, retro game style, limited palette' },
  { label: 'Stained Glass',      emoji: '🌈', suffix: ', stained glass art, leaded glass, cathedral, colorful geometric patterns' },
  { label: 'Minimalist',         emoji: '⬜', suffix: ', minimalist art, simple shapes, clean lines, flat design, modern' },
]

const EXAMPLE_PROMPTS = [
  'A phoenix rising from flames in a mystical forest',
  'Portrait of a samurai warrior in feudal Japan',
  'Underwater castle with mermaids and coral',
  'Dragon perched on a mountain at dusk',
  'A bustling medieval market scene',
  'Aurora borealis over a snowy landscape',
]

type Stage = 'idle' | 'generating' | 'done' | 'error'

export default function AiArtGeneratorClient() {
  const [prompt,       setPrompt]       = useState('')
  const [style,        setStyle]        = useState(0)
  const [stage,        setStage]        = useState<Stage>('idle')
  const [resultUrl,    setResultUrl]    = useState<string | null>(null)
  const [error,        setError]        = useState<string | null>(null)
  const [progress,     setProgress]     = useState(0)
  const [statusMsg,    setStatusMsg]    = useState('')
  const [retryCount,   setRetryCount]   = useState(0)
  const [downloaded,   setDownloaded]   = useState(false)
  const progRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const MSGS = ['Sending to FLUX AI...', 'Composing artwork...', 'Adding artistic details...', 'Applying style...', 'Finishing touches...']

  const startProgress = () => {
    let i = 0
    setProgress(5); setStatusMsg(MSGS[0])
    progRef.current = setInterval(() => {
      setProgress(p => p >= 85 ? (clearInterval(progRef.current!), 85) : p + Math.random() * 4)
      i = Math.min(i + 1, MSGS.length - 1); setStatusMsg(MSGS[i])
    }, 3500)
  }

  const stopProgress = () => clearInterval(progRef.current!)

  const handleGenerate = async (isRetry = false) => {
    if (!prompt.trim()) { setError('Please describe the artwork you want to create.'); return }
    setStage('generating'); setError(null); setResultUrl(null); setDownloaded(false)
    if (!isRetry) setRetryCount(0)
    startProgress()

    const fullPrompt = prompt.trim() + ART_STYLES[style].suffix

    try {
      const res = await fetch('/api/hf-image-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: fullPrompt, width: 1024, height: 1024 }),
      })

      if (res.status === 503) {
        const data = await res.json()
        const waitSec = Math.min(data.estimated_time ?? 30, 60)
        stopProgress(); setStatusMsg(`Warming up AI model... retrying in ${waitSec}s`); setProgress(10)
        if (retryCount < 3) {
          setRetryCount(r => r + 1)
          await new Promise(r => setTimeout(r, waitSec * 1000))
          stopProgress(); await handleGenerate(true); return
        } else { throw new Error('Model is still loading. Please try again in a moment.') }
      }

      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error((d as { error?: string }).error || 'Art generation failed')
      }

      stopProgress(); setProgress(95); setStatusMsg('Saving artwork...')
      const blob = await res.blob()
      const url  = URL.createObjectURL(blob)
      setResultUrl(url); setProgress(100); setStatusMsg('Done!'); setStage('done')
    } catch (err) {
      stopProgress()
      setError(err instanceof Error ? err.message : 'Generation failed'); setStage('error'); setProgress(0)
    }
  }

  const handleDownload = () => {
    if (!resultUrl) return
    const a = document.createElement('a')
    a.href = resultUrl
    a.download = `QuickToolify_Art_${ART_STYLES[style].label.replace(/\s+/g, '_')}.png`
    a.click(); setDownloaded(true)
  }

  const reset = () => { setStage('idle'); setResultUrl(null); setError(null); setProgress(0); setStatusMsg(''); setDownloaded(false) }

  const circ = 2 * Math.PI * 44
  const dash = circ - (progress / 100) * circ

  return (
    <section className="uploader-section" aria-label="AI Art Generator">

      <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: '1.5rem', marginBottom: '1rem' }}>
        <label htmlFor="art-prompt" style={{ display: 'block', fontWeight: 700, fontSize: '1rem', color: '#1e293b', marginBottom: '0.5rem' }}>
          ✏️ Describe your artwork
        </label>
        <textarea id="art-prompt" value={prompt} onChange={e => setPrompt(e.target.value)}
          placeholder="E.g. A mystical dragon in a moonlit forest, surrounded by glowing flowers..."
          rows={3} maxLength={500} disabled={stage === 'generating'}
          style={{ width: '100%', border: '1.5px solid #e2e8f0', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.95rem', resize: 'vertical', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }}
          onFocus={e => { e.target.style.borderColor = ACCENT }} onBlur={e => { e.target.style.borderColor = '#e2e8f0' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.3rem' }}>
          <p style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Be creative — the AI handles the artistic details</p>
          <span style={{ fontSize: '0.78rem', color: prompt.length > 450 ? '#ef4444' : '#94a3b8' }}>{prompt.length}/500</span>
        </div>
        <div style={{ marginTop: '0.75rem' }}>
          <p style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, marginBottom: '0.4rem' }}>Try an idea:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {EXAMPLE_PROMPTS.map((ex, i) => (
              <button key={i} onClick={() => setPrompt(ex)} disabled={stage === 'generating'}
                style={{ background: '#fdf2f8', border: '1px solid #fbcfe8', borderRadius: 20, padding: '3px 10px', fontSize: '0.75rem', color: '#be185d', cursor: 'pointer' }}>
                {ex.slice(0, 35)}...
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Art Style Grid */}
      <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: '1rem', marginBottom: '1rem' }}>
        <p style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1e293b', marginBottom: '0.75rem' }}>🎨 Choose Art Style</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '0.5rem' }}>
          {ART_STYLES.map((s, i) => (
            <button key={i} onClick={() => setStyle(i)} disabled={stage === 'generating'}
              style={{
                padding: '8px 10px', borderRadius: 10, fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
                textAlign: 'left', display: 'flex', alignItems: 'center', gap: '6px',
                background: style === i ? '#fdf2f8' : '#f8fafc',
                color: style === i ? ACCENT : '#475569',
                border: `1.5px solid ${style === i ? ACCENT : '#e2e8f0'}`,
              }}>
              <span>{s.emoji}</span> {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      {stage !== 'generating' && (
        <button onClick={() => handleGenerate()} disabled={!prompt.trim()}
          style={{ width: '100%', padding: '0.9rem', borderRadius: 12, border: 'none', background: prompt.trim() ? `linear-gradient(135deg, ${ACCENT}, #db2777)` : '#e2e8f0', color: prompt.trim() ? '#fff' : '#94a3b8', fontSize: '1.05rem', fontWeight: 700, cursor: prompt.trim() ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          aria-label="Generate AI art">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          Create Artwork — Free
        </button>
      )}

      {/* Generating */}
      {stage === 'generating' && (
        <div style={{ textAlign: 'center', padding: '2rem 1rem', background: '#fff', borderRadius: 16, border: '1.5px solid #e2e8f0' }}>
          <svg width="110" height="110" viewBox="0 0 110 110" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
            <circle cx="55" cy="55" r="44" fill="none" stroke="#e2e8f0" strokeWidth="8"/>
            <circle cx="55" cy="55" r="44" fill="none" stroke="url(#artGrad)" strokeWidth="8" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash} transform="rotate(-90 55 55)" style={{ transition: 'stroke-dashoffset 0.4s ease' }}/>
            <defs><linearGradient id="artGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor={ACCENT}/><stop offset="100%" stopColor="#9333ea"/></linearGradient></defs>
          </svg>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: ACCENT, marginTop: '-3.5rem', marginBottom: '2.5rem' }}>{Math.round(progress)}%</div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.3rem' }}>🎨 Creating {ART_STYLES[style].label}...</h3>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{statusMsg}</p>
          <p style={{ color: '#94a3b8', fontSize: '0.78rem', marginTop: '0.5rem' }}>Takes 10–40 seconds. Please wait...</p>
        </div>
      )}

      {/* Error */}
      {stage === 'error' && error && (
        <div style={{ background: '#fef2f2', border: '1.5px solid #fca5a5', borderRadius: 12, padding: '1rem', textAlign: 'center' }}>
          <p style={{ color: '#dc2626', fontWeight: 600, margin: '0 0 0.75rem' }}>⚠️ {error}</p>
          <button onClick={reset} style={{ padding: '0.6rem 1.5rem', background: ACCENT, color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>Try Again</button>
        </div>
      )}

      {/* Result */}
      {stage === 'done' && resultUrl && (
        <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: '1.5rem' }}>
          <p style={{ fontWeight: 700, color: '#1e293b', marginBottom: '0.75rem', textAlign: 'center' }}>✅ Your Artwork is Ready!</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={resultUrl} alt={`AI art: ${prompt}`} style={{ width: '100%', borderRadius: 12, display: 'block', border: '1px solid #e2e8f0', marginBottom: '1rem' }} />
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button onClick={handleDownload} style={{ flex: 1, padding: '0.8rem', background: `linear-gradient(135deg, ${ACCENT}, #db2777)`, color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              {downloaded ? '✓ Downloaded!' : (<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Download Artwork</>)}
            </button>
            <button onClick={() => { setPrompt(''); reset() }} style={{ padding: '0.8rem 1.2rem', background: '#f1f5f9', border: '1.5px solid #e2e8f0', borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: '#475569' }}>+ New Art</button>
            <button onClick={reset} style={{ padding: '0.8rem 1.2rem', background: '#fdf2f8', border: `1.5px solid ${ACCENT}44`, borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: ACCENT }}>🔄 Regenerate</button>
          </div>
        </div>
      )}

      <div className="uploader-trust-row" role="list" aria-label="Features">
        <div className="uploader-trust-item" role="listitem">
          <div className="uti-icon" style={{ background: '#fdf2f8' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <div><p className="uti-title">FLUX.1-schnell</p><p className="uti-desc">State-of-the-art AI art model</p></div>
        </div>
        <div className="uploader-trust-item" role="listitem">
          <div className="uti-icon uti-green"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></div>
          <div><p className="uti-title">12 Art Styles</p><p className="uti-desc">Oil painting, watercolor, anime & more</p></div>
        </div>
        <div className="uploader-trust-item" role="listitem">
          <div className="uti-icon uti-blue"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
          <div><p className="uti-title">Commercial Use OK</p><p className="uti-desc">Apache 2.0 — use freely</p></div>
        </div>
      </div>
    </section>
  )
}
