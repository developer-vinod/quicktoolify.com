'use client'

import { useState } from 'react'

export default function AILandingCopyGeneratorClient() {
  const [product, setProduct] = useState('')
  const [audience, setAudience] = useState('online course creators')
  const [goal, setGoal] = useState('increase conversions')
  const [copy, setCopy] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const generateCopy = async () => {
    setError('')
    setCopied(false)
    if (!product.trim() || !goal.trim()) {
      setError('Please enter your product and conversion goal.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Write high-converting landing page copy for the following:

Product or service: ${product.trim()}
Target audience: ${audience.trim()}
Goal: ${goal.trim()}

Include:
- Hero headline
- Supporting subheadline
- 3 benefit bullets
- Primary call-to-action
- One short trust statement or guarantee
- Suggested SEO keyword usage and page angle

Output the copy as plain text ready for a landing page.`,
          maxTokens: 900,
        }),
      })

      const data = await response.json()
      if (data.text) {
        setCopy(data.text)
      } else if (data.error) {
        setError(data.error)
      } else {
        setError('Failed to generate landing page copy. Please try again.')
      }
    } catch (err: any) {
      setError(err?.message || 'Network error while generating copy.')
    } finally {
      setLoading(false)
    }
  }

  const copyText = () => {
    if (!copy) return
    navigator.clipboard.writeText(copy)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="ai-tool-section">
      <div className="ai-tool-grid">
        <div className="ai-tool-panel">
          <div className="form-group">
            <label>Product or Service</label>
            <textarea
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="Describe your product, service, or offer in one sentence"
              rows={4}
            />
          </div>

          <div className="form-group">
            <label>Target Audience</label>
            <input
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g. busy entrepreneurs, online course creators"
            />
          </div>

          <div className="form-group">
            <label>Goal</label>
            <input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. increase signups, boost trial conversions"
            />
          </div>

          {error && <div className="error-box">{error}</div>}

          <button onClick={generateCopy} disabled={loading} className="primary-btn">
            {loading ? 'Generating copy...' : 'Generate Landing Copy'}
          </button>
        </div>

        <div className="ai-tool-output">
          <div className="output-header">
            <h3>Generated Landing Page Copy</h3>
            <button onClick={copyText} disabled={!copy} className="secondary-btn">
              {copied ? 'Copied' : 'Copy Copy'}
            </button>
          </div>
          <div className="output-box">
            {copy ? <pre>{copy}</pre> : <p>Enter your product details and goal, then generate copy built for conversions.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
