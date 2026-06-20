'use client'

import { useState } from 'react'

export default function AIArticleRewriterClient() {
  const [sourceText, setSourceText] = useState('')
  const [output, setOutput] = useState('')
  const [tone, setTone] = useState('Professional')
  const [goal, setGoal] = useState('improve clarity and flow')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const rewriteContent = async () => {
    setError('')
    setCopied(false)

    if (!sourceText.trim() || sourceText.trim().length < 30) {
      setError('Please paste the text you want rewritten.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Rewrite the following text to be more engaging, clearer, and easier to read while preserving the original meaning.

Rewrite goal: ${goal}.
Tone: ${tone}.

Text:
${sourceText.trim()}

Return only the rewritten text as plain text.`,
          maxTokens: 900,
        }),
      })

      const data = await response.json()
      if (data.text) {
        setOutput(data.text)
      } else if (data.error) {
        setError(data.error)
      } else {
        setError('Unable to rewrite the text. Please try again.')
      }
    } catch (err: any) {
      setError(err?.message || 'Network error while rewriting content.')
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
            <label>Text to Rewrite</label>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Paste your article, paragraph or copy here"
              rows={8}
            />
          </div>

          <div className="form-group">
            <label>Rewrite Goal</label>
            <input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g. improve clarity and flow"
            />
          </div>

          <div className="form-group">
            <label>Tone</label>
            <select value={tone} onChange={(e) => setTone(e.target.value)}>
              <option>Professional</option>
              <option>Conversational</option>
              <option>Persuasive</option>
              <option>Friendly</option>
              <option>Informative</option>
            </select>
          </div>

          {error && <div className="error-box">{error}</div>}

          <button onClick={rewriteContent} disabled={loading} className="primary-btn">
            {loading ? 'Rewriting text...' : 'Rewrite Content'}
          </button>
        </div>

        <div className="ai-tool-output">
          <div className="output-header">
            <h3>Rewritten Text</h3>
            <button onClick={copyText} disabled={!output} className="secondary-btn">
              {copied ? 'Copied' : 'Copy Rewritten Text'}
            </button>
          </div>
          <div className="output-box">
            {output ? <pre>{output}</pre> : <p>Paste text above and rewrite it into clearer, more engaging copy.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
