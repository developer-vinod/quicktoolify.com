'use client'
import { useState } from 'react'

export default function AIImageGeneratorClient() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleGenerate() {
    if (!prompt.trim()) return
    setLoading(true)
    setError(null)
    setImageUrl(null)
    try {
      const res = await fetch('/api/hf-image-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })
      if (!res.ok) throw new Error('Generation failed. Please try again.')
      const blob = await res.blob()
      setImageUrl(URL.createObjectURL(blob))
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '24px 16px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Describe the image you want to generate... e.g. 'A futuristic city at night with neon lights, cyberpunk style, detailed'"
          rows={4}
          style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 15, resize: 'vertical', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }}
        />
        <button
          onClick={handleGenerate}
          disabled={loading || !prompt.trim()}
          style={{ background: loading ? '#94a3b8' : '#3b82f6', color: '#fff', border: 'none', borderRadius: 10, padding: '13px 28px', fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', transition: 'background 0.2s' }}
        >
          {loading ? '⏳ Generating...' : '✨ Generate Image'}
        </button>
      </div>
      {error && (
        <div style={{ marginTop: 16, padding: '12px 16px', background: '#fee2e2', borderRadius: 8, color: '#dc2626', fontSize: 14 }}>
          {error}
        </div>
      )}
      {imageUrl && (
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageUrl} alt="AI generated image" style={{ maxWidth: '100%', borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.12)' }} />
          <div style={{ marginTop: 12 }}>
            <a
              href={imageUrl}
              download="ai-generated-image.png"
              style={{ display: 'inline-block', background: '#10b981', color: '#fff', borderRadius: 8, padding: '10px 24px', textDecoration: 'none', fontWeight: 600, fontSize: 14 }}
            >
              ⬇️ Download Image
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
