'use client'

import { useState } from 'react'

export default function AIBlogOutlineGeneratorClient() {
  const [topic, setTopic] = useState('')
  const [audience, setAudience] = useState('small business owners')
  const [keyword, setKeyword] = useState('')
  const [tone, setTone] = useState('Professional')
  const [outline, setOutline] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const generateOutline = async () => {
    setError('')
    setCopied(false)

    if (!topic.trim() || !keyword.trim()) {
      setError('Please add both a blog topic and focus keyword.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Write a detailed blog article outline for the topic: ${topic.trim()}. Target audience: ${audience.trim()}. Focus keyword: ${keyword.trim()}. Tone: ${tone}. Include:
- A compelling title
- A brief introduction paragraph summary
- 5 section headings with short descriptions for each
- A conclusion section with call to action
- Suggested internal link idea and target keyword placement

Return the outline as plain text in a clear, easy-to-copy format.`,
          maxTokens: 900,
        }),
      })

      const data = await response.json()
      if (data.text) {
        setOutline(data.text)
      } else if (data.error) {
        setError(data.error)
      } else {
        setError('Unable to generate outline. Please try again.')
      }
    } catch (err: any) {
      setError(err?.message || 'Network error while generating outline.')
    } finally {
      setLoading(false)
    }
  }

  const copyOutline = () => {
    if (!outline) return
    navigator.clipboard.writeText(outline)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="ai-tool-section">
      <div className="ai-tool-grid">
        <div className="ai-tool-panel">
          <div className="form-group">
            <label>Blog Topic</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Content marketing for startups"
            />
          </div>

          <div className="form-group">
            <label>Target Audience</label>
            <input
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g. SaaS founders, marketing managers"
            />
          </div>

          <div className="form-group">
            <label>Focus Keyword</label>
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="e.g. blog outline generator"
            />
          </div>

          <div className="form-group">
            <label>Tone</label>
            <select value={tone} onChange={(e) => setTone(e.target.value)}>
              <option>Professional</option>
              <option>Conversational</option>
              <option>Persuasive</option>
              <option>Informative</option>
            </select>
          </div>

          {error && <div className="error-box">{error}</div>}

          <button onClick={generateOutline} disabled={loading} className="primary-btn">
            {loading ? 'Generating outline...' : 'Generate Blog Outline'}
          </button>
        </div>

        <div className="ai-tool-output">
          <div className="output-header">
            <h3>Generated Blog Outline</h3>
            <button onClick={copyOutline} disabled={!outline} className="secondary-btn">
              {copied ? 'Copied' : 'Copy Outline'}
            </button>
          </div>
          <div className="output-box">
            {outline ? <pre>{outline}</pre> : <p>Enter your topic and keyword above, then generate a strong SEO outline.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
