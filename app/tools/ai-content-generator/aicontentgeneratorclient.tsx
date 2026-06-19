'use client'

import { useState } from 'react'

export default function AIContentGeneratorClient() {
  const [topic, setTopic] = useState('')
  const [audience, setAudience] = useState('small business owners')
  const [tone, setTone] = useState('Informative')
  const [length, setLength] = useState('700-900 words')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const generateContent = async () => {
    setError('')
    setCopied(false)

    if (!topic.trim()) {
      setError('Please enter a topic or content idea.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a complete SEO-friendly article on the topic: ${topic.trim()}.
Target audience: ${audience.trim()}.
Tone: ${tone}.
Length: ${length}.

Include:
- A strong title
- An engaging introduction
- 5 clear sections with headings
- A conclusion with a call to action
- Natural keyword usage throughout

Return the result as plain text only, ready to copy and publish.`,
          maxTokens: 1200,
        }),
      })

      const data = await response.json()
      if (data.text) {
        setOutput(data.text)
      } else if (data.error) {
        setError(data.error)
      } else {
        setError('Unable to generate content. Please try again.')
      }
    } catch (err: any) {
      setError(err?.message || 'Network error while generating content.')
    } finally {
      setLoading(false)
    }
  }

  const copyText = () => {
    if (!output) return
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="ai-tool-section">
      <div className="ai-tool-grid">
        <div className="ai-tool-panel">
          <div className="form-group">
            <label>Content Topic</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. remote work productivity tips"
            />
          </div>

          <div className="form-group">
            <label>Target Audience</label>
            <input
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g. SaaS founders, marketers"
            />
          </div>

          <div className="form-group">
            <label>Tone</label>
            <select value={tone} onChange={(e) => setTone(e.target.value)}>
              <option>Informative</option>
              <option>Conversational</option>
              <option>Persuasive</option>
              <option>Professional</option>
              <option>Friendly</option>
            </select>
          </div>

          <div className="form-group">
            <label>Desired Length</label>
            <input
              value={length}
              onChange={(e) => setLength(e.target.value)}
              placeholder="e.g. 700-900 words"
            />
          </div>

          {error && <div className="error-box">{error}</div>}

          <button onClick={generateContent} disabled={loading} className="primary-btn">
            {loading ? 'Generating content...' : 'Generate Content'}
          </button>
        </div>

        <div className="ai-tool-output">
          <div className="output-header">
            <h3>Generated Article</h3>
            <button onClick={copyText} disabled={!output} className="secondary-btn">
              {copied ? 'Copied' : 'Copy Content'}
            </button>
          </div>
          <div className="output-box">
            {output ? <pre>{output}</pre> : <p>Enter your topic and audience, then generate SEO-ready content instantly.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
