'use client'

import { useState } from 'react'

export default function AiEssayWriterClient() {
  const [topic, setTopic] = useState('')
  const [essayType, setEssayType] = useState('Argumentative')
  const [tone, setTone] = useState('Academic')
  const [wordCount, setWordCount] = useState('500-700 words')
  const [essay, setEssay] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const generateEssay = async () => {
    setError('')
    setCopied(false)

    if (!topic.trim()) {
      setError('Please enter an essay topic.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Write a complete ${essayType} essay on the topic: "${topic.trim()}
Tone: ${tone}
Target length: ${wordCount}

Include:
- A clear, engaging title
- A strong introduction with a thesis statement
- 3-5 well-structured body paragraphs
- A compelling conclusion
- Proper transitions between paragraphs
- Logical flow of ideas

Return as plain text only, ready to copy and use for learning inspiration.`,
          maxTokens: 1200,
        }),
      })

      const data = await response.json()
      if (data.text) {
        setEssay(data.text)
      } else if (data.error) {
        setError(data.error)
      } else {
        setError('Unable to generate essay. Please try again.')
      }
    } catch (err: any) {
      setError(err?.message || 'Network error while generating essay.')
    } finally {
      setLoading(false)
    }
  }

  const copyText = () => {
    if (!essay) return
    navigator.clipboard.writeText(essay)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="ai-tool-section">
      <div className="ai-tool-grid">
        <div className="ai-tool-panel">
          <div className="form-group">
            <label>Essay Topic</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. The impact of technology on education"
            />
          </div>

          <div className="form-group">
            <label>Essay Type</label>
            <select value={essayType} onChange={(e) => setEssayType(e.target.value)}>
              <option>Argumentative</option>
              <option>Persuasive</option>
              <option>Expository</option>
              <option>Narrative</option>
              <option>Descriptive</option>
              <option>Compare and Contrast</option>
            </select>
          </div>

          <div className="form-group">
            <label>Tone</label>
            <select value={tone} onChange={(e) => setTone(e.target.value)}>
              <option>Academic</option>
              <option>Professional</option>
              <option>Conversational</option>
              <option>Formal</option>
              <option>Friendly</option>
            </select>
          </div>

          <div className="form-group">
            <label>Target Word Count</label>
            <input
              value={wordCount}
              onChange={(e) => setWordCount(e.target.value)}
              placeholder="e.g. 500-700 words"
            />
          </div>

          {error && <div className="error-box">{error}</div>}

          <button onClick={generateEssay} disabled={loading} className="primary-btn">
            {loading ? 'Generating Essay...' : 'Generate Essay'}
          </button>
        </div>

        <div className="ai-tool-output">
          <div className="output-header">
            <h3>Generated Essay</h3>
            <button onClick={copyText} disabled={!essay} className="secondary-btn">
              {copied ? 'Copied' : 'Copy Essay'}
            </button>
          </div>
          <div className="output-box">
            {essay ? <pre>{essay}</pre> : <p>Enter your essay topic and preferences, then generate a high-quality essay for inspiration.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}