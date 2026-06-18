'use client'

import { useState } from 'react'

export default function AIPressReleaseClient() {
  const [headline, setHeadline] = useState('')
  const [details, setDetails] = useState('')
  const [release, setRelease] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateRelease = async () => {
    if (!headline.trim() || !details.trim()) {
      alert('Please enter both headline and details')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Write a professional press release with:
Headline: ${headline}
Details: ${details}

Include:
1. Professional dateline and headline
2. Opening paragraph (who, what, when, where, why)
3. Body paragraphs (key information and context)
4. About the company (boilerplate)
5. Contact information (template)
6. Media contact details

Make it:
- Newsworthy and engaging
- Follow standard press release format
- Professional tone
- Quote from company representative`,
          maxTokens: 1000,
        }),
      })

      const data = await response.json()
      if (data.content) {
        setRelease(data.content)
      }
    } catch (error) {
      alert('Error generating press release')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (release) {
      navigator.clipboard.writeText(release)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>AI Press Release Generator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Announcement Headline:</strong>
          <input
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="e.g., XYZ Company Launches Revolutionary AI Tool"
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Key Details:</strong>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Include what's being announced, why it matters, key features, launch date, etc."
            style={{ marginTop: '8px', padding: '10px', width: '100%', minHeight: '100px' }}
          />
        </label>
      </div>

      <button
        onClick={generateRelease}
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
        {loading ? 'Generating...' : 'Generate Press Release'}
      </button>

      {release && (
        <div style={{ backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '4px' }}>
          <h3>Generated Press Release</h3>
          <div
            style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '4px',
              minHeight: '300px',
              marginBottom: '12px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              lineHeight: '1.8',
              fontSize: '13px',
            }}
          >
            {release}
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
            {copied ? 'Copied!' : 'Copy Press Release'}
          </button>
        </div>
      )}
    </div>
  )
}
