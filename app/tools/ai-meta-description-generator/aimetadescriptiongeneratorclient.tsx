'use client'

import { useState } from 'react'

export default function AIMetaDescriptionGeneratorClient() {
  const [topic, setTopic] = useState('')
  const [keywords, setKeywords] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [charCount, setCharCount] = useState(0)
  const [copied, setCopied] = useState(false)

  const generateDescription = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic or URL')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate 5 SEO-optimized meta descriptions (155-160 characters each) for the following:
Topic: ${topic}
Keywords: ${keywords || 'auto-detect'}

Format each description on a new line, numbered 1-5. Each should:
- Be 155-160 characters
- Include primary keywords naturally
- Start with action words
- Be compelling and click-worthy
- Not include the exact topic name if possible`,
          maxTokens: 800,
        }),
      })

      const data = await response.json()
      if (data.content) {
        setDescription(data.content)
        setCharCount(data.content.length)
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to generate description. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (description) {
      navigator.clipboard.writeText(description)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>AI Meta Description Generator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Topic or Page Content:</strong>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter your page topic, URL, or content snippet..."
            style={{ marginTop: '8px', padding: '10px', width: '100%', minHeight: '100px', fontFamily: 'Arial' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Keywords (optional):</strong>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="e.g., best software, affordable tools, online solution"
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          />
        </label>
      </div>

      <button
        onClick={generateDescription}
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
          opacity: loading ? 0.6 : 1,
        }}
      >
        {loading ? 'Generating...' : 'Generate Descriptions'}
      </button>

      {description && (
        <div style={{ backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '4px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ margin: 0 }}>Generated Descriptions</h3>
            <span style={{ fontSize: '14px', color: '#666' }}>Char count: {charCount}</span>
          </div>

          <div
            style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '4px',
              minHeight: '150px',
              marginBottom: '12px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              fontFamily: 'monospace',
              fontSize: '14px',
              lineHeight: '1.6',
            }}
          >
            {description}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button
              onClick={handleCopy}
              style={{
                padding: '10px 20px',
                cursor: 'pointer',
                backgroundColor: copied ? '#10b981' : '#0284c7',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
              }}
            >
              {copied ? 'Copied!' : 'Copy Description'}
            </button>
            <button
              onClick={() => {
                setDescription('')
                setCharCount(0)
              }}
              style={{
                padding: '10px 20px',
                cursor: 'pointer',
                backgroundColor: '#6b7280',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
              }}
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <div style={{ backgroundColor: '#f3f4f6', padding: '15px', borderRadius: '4px', marginTop: '20px' }}>
        <h4>💡 Tips for Meta Descriptions:</h4>
        <ul>
          <li>Keep between 155-160 characters for desktop (120 for mobile)</li>
          <li>Include your primary keyword naturally</li>
          <li>Write compelling, action-oriented copy</li>
          <li>Make users want to click through</li>
          <li>Avoid keyword stuffing</li>
          <li>Be accurate and relevant to page content</li>
        </ul>
      </div>
    </div>
  )
}
