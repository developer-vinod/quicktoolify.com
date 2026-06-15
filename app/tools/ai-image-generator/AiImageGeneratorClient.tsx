'use client'
import { useState, useRef } from 'react'

const ACCENT = '#7c3aed'

const STYLE_PRESETS = [
  { label: 'Photorealistic', suffix: ', photorealistic, 8k, ultra detailed, professional photography' },
  { label: 'Digital Art',    suffix: ', digital art, concept art, artstation, trending' },
  { label: 'Oil Painting',   suffix: ', oil painting, canvas, fine art, museum quality' },
  { label: 'Anime',          suffix: ', anime style, manga, vibrant colors, detailed' },
  { label: 'Watercolor',     suffix: ', watercolor painting, soft colors, artistic' },
  { label: 'Sketch',         suffix: ', pencil sketch, charcoal drawing, detailed linework' },
  { label: 'Cinematic',      suffix: ', cinematic lighting, movie still, dramatic, moody' },
  { label: '3D Render',      suffix: ', 3d render, octane render, cinema 4d, blender' },
]

const EXAMPLE_PROMPTS = [
  'A majestic lion in a savanna at golden hour',
  'Cyberpunk cityscape at night with neon lights',
  'Cozy coffee shop interior with warm lighting',
  'Mountain lake reflection at sunset',
  'Portrait of a wizard casting a spell',
  'Space station orbiting a blue planet',
]

const SIZE_OPTIONS = [
  { label: '1:1 (1024×1024)', width: 1024, height: 1024 },
  { label: '16:9 (1024×576)', width: 1024, height: 576 },
  { label: '9:16 (576×1024)', width: 576,  height: 1024 },
  { label: '4:3 (1024×768)',  width: 1024, height: 768  },
]

type Stage = 'idle' | 'generating' | 'done' | 'error'

export default function AiImageGeneratorClient() {
  const [prompt,        setPrompt]        = useState('')
  const [selectedStyle, setSelectedStyle] = useState(0)
  const [selectedSize,  setSelectedSize]  = useState(0)
  const [stage,         setStage]         = useState<Stage>('idle')
  const [resultUrl,     setResultUrl]     = useState<string | null>(null)
  const [error,         setError]         = useState<string | null>(null)
  const [progress,      setProgress]      = useState(0)
  const [statusMsg,     setStatusMsg]     = useState('')
  const [retryCount,    setRetryCount]    = useState(0)
  const [downloaded,    setDownloaded]    = useState(false)
  const progRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const STATUS_MSGS = [
    'Sending prompt to FLUX AI...',
    'AI is processing your prompt...',
    'Generating image pixels...',
    'Adding details and textures...',
    'Finalizing your image...',
  ]

  const startProgress = () => {
    let i = 0
    setProgress(5)
    setStatusMsg(STATUS_MSGS[0])
    progRef.current = setInterval(() => {
      setProgress(p => {
        if (p >= 85) { clearInterval(progRef.current!); return 85 }
        return p + Math.random() * 4
      })
      i = Math.min(i + 1, STATUS_MSGS.length - 1)
      setStatusMsg(STATUS_MSGS[i])
    }, 3000)
  }

  const stopProgress = () => {
    clearInterval(progRef.current!)
  }

  const handleGenerate = async (isRetry = false) => {
    if (!prompt.trim()) {
      setError('Please enter a prompt to generate an image.')
      return
    }

    setStage('generating')
    setError(null)
    setResultUrl(null)
    setDownloaded(false)
    if (!isRetry) setRetryCount(0)
    startProgress()

    const fullPrompt = prompt.trim() + STYLE_PRESETS[selectedStyle].suffix
    const size = SIZE_OPTIONS[selectedSize]

    try {
      const res = await fetch('/api/hf-image-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: fullPrompt,
          width:  size.width,
          height: size.height,
        }),
      })

      // Model loading — retry after wait
      if (res.status === 503) {
        const data = await res.json()
        const waitSec = Math.min(data.estimated_time ?? 30, 60)
        stopProgress()
        setStatusMsg(`Model is warming up, retrying in ${waitSec}s...`)
        setProgress(10)

        if (retryCount < 3) {
          setRetryCount(r => r + 1)
          await new Promise(resolve => setTimeout(resolve, waitSec * 1000))
          stopProgress()
          await handleGenerate(true)
          return
        } else {
          throw new Error('Model is still loading. Please try again in 1 minute.')
        }
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error((data as { error?: string }).error || 'Generation failed')
      }

      stopProgress()
      setProgress(95)
      setStatusMsg('Saving image...')

      const blob = await res.blob()
      const url  = URL.createObjectURL(blob)
      setResultUrl(url)
      setProgress(100)
      setStatusMsg('Done!')
      setStage('done')
    } catch (err) {
      stopProgress()
      const msg = err instanceof Error ? err.message : 'Image generation failed'
      setError(msg)
      setStage('error')
      setProgress(0)
    }
  }

  const handleDownload = () => {
    if (!resultUrl) return
    const a = document.createElement('a')
    a.href = resultUrl
    const safeName = prompt.trim().slice(0, 40).replace(/[^a-z0-9]/gi, '_').toLowerCase()
    a.download = `QuickToolify_AI_${safeName}.png`
    a.click()
    setDownloaded(true)
  }

  const handleReset = () => {
    setStage('idle')
    setResultUrl(null)
    setError(null)
    setProgress(0)
    setStatusMsg('')
    setDownloaded(false)
  }

  const circ = 2 * Math.PI * 44
  const dash = circ - (progress / 100) * circ

  return (
    <section className="uploader-section" aria-label="AI Image Generator">

      {/* ── Prompt Input Area ── */}
      <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: '1.5rem', marginBottom: '1rem' }}>
        <label htmlFor="ai-prompt" style={{ display: 'block', fontWeight: 700, fontSize: '1rem', color: '#1e293b', marginBottom: '0.5rem' }}>
          ✏️ Describe your image
        </label>
        <textarea
          id="ai-prompt"
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="E.g. A majestic lion in a golden savanna at sunset, photorealistic..."
          rows={3}
          maxLength={500}
          style={{
            width: '100%', border: '1.5px solid #e2e8f0', borderRadius: 10, padding: '0.75rem 1rem',
            fontSize: '0.95rem', resize: 'vertical', fontFamily: 'inherit', outline: 'none',
            boxSizing: 'border-box', transition: 'border-color 0.2s',
          }}
          onFocus={e => { e.target.style.borderColor = ACCENT }}
          onBlur={e => { e.target.style.borderColor = '#e2e8f0' }}
          aria-describedby="prompt-hint"
          disabled={stage === 'generating'}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.3rem' }}>
          <p id="prompt-hint" style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
            Be descriptive — include subject, style, lighting, mood
          </p>
          <span style={{ fontSize: '0.78rem', color: prompt.length > 450 ? '#ef4444' : '#94a3b8' }}>
            {prompt.length}/500
          </span>
        </div>

        {/* Example Prompts */}
        <div style={{ marginTop: '0.75rem' }}>
          <p style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, marginBottom: '0.4rem' }}>Try an example:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {EXAMPLE_PROMPTS.map((ex, i) => (
              <button
                key={i}
                onClick={() => setPrompt(ex)}
                disabled={stage === 'generating'}
                style={{
                  background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 20,
                  padding: '3px 10px', fontSize: '0.75rem', color: '#475569', cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = ACCENT; (e.target as HTMLButtonElement).style.color = ACCENT }}
                onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = '#e2e8f0'; (e.target as HTMLButtonElement).style.color = '#475569' }}
              >
                {ex.slice(0, 35)}...
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Style + Size Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        {/* Style */}
        <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: '1rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1e293b', marginBottom: '0.6rem' }}>🎨 Style</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {STYLE_PRESETS.map((s, i) => (
              <button
                key={i}
                onClick={() => setSelectedStyle(i)}
                disabled={stage === 'generating'}
                style={{
                  padding: '4px 12px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 600,
                  cursor: 'pointer', transition: 'all 0.15s',
                  background: selectedStyle === i ? ACCENT : '#f1f5f9',
                  color: selectedStyle === i ? '#fff' : '#475569',
                  border: `1.5px solid ${selectedStyle === i ? ACCENT : '#e2e8f0'}`,
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Size */}
        <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: '1rem' }}>
          <p style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1e293b', marginBottom: '0.6rem' }}>📐 Size</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {SIZE_OPTIONS.map((s, i) => (
              <button
                key={i}
                onClick={() => setSelectedSize(i)}
                disabled={stage === 'generating'}
                style={{
                  padding: '6px 12px', borderRadius: 8, fontSize: '0.82rem', fontWeight: 600,
                  cursor: 'pointer', transition: 'all 0.15s', textAlign: 'left',
                  background: selectedSize === i ? '#f5f3ff' : '#f8fafc',
                  color: selectedSize === i ? ACCENT : '#475569',
                  border: `1.5px solid ${selectedSize === i ? ACCENT : '#e2e8f0'}`,
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Generate Button ── */}
      {stage !== 'generating' && (
        <button
          onClick={() => handleGenerate()}
          disabled={!prompt.trim()}
          style={{
            width: '100%', padding: '0.9rem', borderRadius: 12, border: 'none',
            background: prompt.trim() ? `linear-gradient(135deg, ${ACCENT}, #4f46e5)` : '#e2e8f0',
            color: prompt.trim() ? '#fff' : '#94a3b8',
            fontSize: '1.05rem', fontWeight: 700, cursor: prompt.trim() ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            transition: 'all 0.2s',
          }}
          aria-label="Generate AI image"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
          Generate Image — Free
        </button>
      )}

      {/* ── Generating State ── */}
      {stage === 'generating' && (
        <div style={{ textAlign: 'center', padding: '2rem 1rem', background: '#fff', borderRadius: 16, border: '1.5px solid #e2e8f0' }}>
          <svg width="110" height="110" viewBox="0 0 110 110" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
            <circle cx="55" cy="55" r="44" fill="none" stroke="#e2e8f0" strokeWidth="8"/>
            <circle cx="55" cy="55" r="44" fill="none" stroke="url(#genGrad)" strokeWidth="8"
              strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash}
              transform="rotate(-90 55 55)" style={{ transition: 'stroke-dashoffset 0.4s ease' }}/>
            <defs>
              <linearGradient id="genGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={ACCENT}/>
                <stop offset="100%" stopColor="#4f46e5"/>
              </linearGradient>
            </defs>
          </svg>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: ACCENT, marginTop: '-3.5rem', marginBottom: '2.5rem' }}>
            {Math.round(progress)}%
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.3rem' }}>
            🤖 FLUX AI is generating your image...
          </h3>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{statusMsg}</p>
          <p style={{ color: '#94a3b8', fontSize: '0.78rem', marginTop: '0.5rem' }}>
            This may take 10–40 seconds. Please wait...
          </p>
        </div>
      )}

      {/* ── Error State ── */}
      {stage === 'error' && error && (
        <div style={{ background: '#fef2f2', border: '1.5px solid #fca5a5', borderRadius: 12, padding: '1rem', textAlign: 'center' }}>
          <p style={{ color: '#dc2626', fontWeight: 600, margin: '0 0 0.75rem' }}>⚠️ {error}</p>
          <button
            onClick={handleReset}
            style={{
              padding: '0.6rem 1.5rem', background: ACCENT, color: '#fff', border: 'none',
              borderRadius: 8, fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem',
            }}
          >
            Try Again
          </button>
        </div>
      )}

      {/* ── Result ── */}
      {stage === 'done' && resultUrl && (
        <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: '1.5rem' }}>
          <p style={{ fontWeight: 700, color: '#1e293b', marginBottom: '0.75rem', textAlign: 'center' }}>
            ✅ Your AI Image is Ready!
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resultUrl}
            alt={`AI generated: ${prompt}`}
            style={{ width: '100%', borderRadius: 12, display: 'block', border: '1px solid #e2e8f0', marginBottom: '1rem' }}
          />

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={handleDownload}
              style={{
                flex: 1, padding: '0.8rem', background: `linear-gradient(135deg, ${ACCENT}, #4f46e5)`,
                color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer',
                fontSize: '0.95rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              }}
              aria-label="Download generated image"
            >
              {downloaded ? (
                <>✓ Downloaded!</>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download PNG — Free
                </>
              )}
            </button>
            <button
              onClick={() => { setPrompt(''); handleReset() }}
              style={{
                padding: '0.8rem 1.2rem', background: '#f1f5f9', border: '1.5px solid #e2e8f0',
                borderRadius: 10, fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem', color: '#475569',
              }}
              aria-label="Generate a new image"
            >
              + New Image
            </button>
            <button
              onClick={handleReset}
              style={{
                padding: '0.8rem 1.2rem', background: '#f0fdf4', border: '1.5px solid #86efac',
                borderRadius: 10, fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem', color: '#16a34a',
              }}
              aria-label="Regenerate same prompt"
            >
              🔄 Regenerate
            </button>
          </div>

          <p style={{ fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center', marginTop: '0.75rem' }}>
            🤖 Powered by FLUX.1-schnell (Apache 2.0) · For personal &amp; commercial use
          </p>
        </div>
      )}

      {/* Trust Badges */}
      <div className="uploader-trust-row" role="list" aria-label="Features">
        <div className="uploader-trust-item" role="listitem">
          <div className="uti-icon" style={{ background: '#f5f3ff' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" aria-hidden="true">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <div><p className="uti-title">FLUX.1-schnell AI</p><p className="uti-desc">State-of-the-art image generation</p></div>
        </div>
        <div className="uploader-trust-item" role="listitem">
          <div className="uti-icon uti-green">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <div><p className="uti-title">Commercial Use OK</p><p className="uti-desc">Apache 2.0 license — use freely</p></div>
        </div>
        <div className="uploader-trust-item" role="listitem">
          <div className="uti-icon uti-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <div><p className="uti-title">No Signup Needed</p><p className="uti-desc">100% free, unlimited generations</p></div>
        </div>
      </div>
    </section>
  )
}
