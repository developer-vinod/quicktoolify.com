'use client'

import { useState } from 'react'

export default function AISalesColorClient() {
  const [product, setProduct] = useState('')
  const [audience, setAudience] = useState('')
  const [benefit, setBenefit] = useState('')
  const [copy, setCopy] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateCopy = async () => {
    if (!product.trim() || !audience.trim()) {
      alert('Please fill in product and target audience')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Write persuasive sales copy for:
Product/Service: ${product}
Target Audience: ${audience}
Main Benefit: ${benefit || 'main value proposition'}

Generate:
1. Attention-grabbing headline
2. Hook/Opening (address pain point)
3. Benefits and features (emotional + logical)
4. Social proof or authority
5. Call-to-action (urgency)
6. Guarantee or reassurance

Make it:
- Persuasive and compelling
- Action-oriented
- Benefit-focused (not feature-focused)
- Clear and concise
- Suitable for ads or landing pages
- Include emotional triggers
- Drive conversions`,
          maxTokens: 800,
        }),
      })

      const data = await response.json()
      if (data.content) {
        setCopy(data.content)
      }
    } catch (error) {
      alert('Error generating sales copy')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (copy) {
      navigator.clipboard.writeText(copy)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>AI Sales Copy Generator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Product/Service:</strong>
          <input
            type="text"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="e.g., Project management software, fitness app"
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Target Audience:</strong>
          <input
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="e.g., Busy entrepreneurs, remote teams"
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Main Benefit (optional):</strong>
          <input
            type="text"
            value={benefit}
            onChange={(e) => setBenefit(e.target.value)}
            placeholder="e.g., Save 10 hours per week"
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          />
        </label>
      </div>

      <button
        onClick={generateCopy}
        disabled={loading}
        style={{
          padding: '12px 24px',
          marginBottom: '20px',
          cursor: loading ? 'not-allowed' : 'pointer',
          backgroundColor: loading ? '#ccc' : '#0284c7',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          width: '100%',
        }}
      >
        {loading ? 'Generating...' : 'Generate Sales Copy'}
      </button>

      {copy && (
        <div style={{ backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '4px' }}>
          <h3>Generated Sales Copy</h3>
          <div
            style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '4px',
              minHeight: '250px',
              marginBottom: '12px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              lineHeight: '1.8',
            }}
          >
            {copy}
          </div>

          <button
            onClick={handleCopy}
            style={{
              padding: '10px 20px',
              cursor: 'pointer',
              backgroundColor: copied ? '#10b981' : '#0284c7',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              width: '100%',
            }}
          >
            {copied ? 'Copied!' : 'Copy Sales Copy'}
          </button>
        </div>
      )}
    </div>
  )
}
