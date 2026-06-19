'use client'

import { useState } from 'react'

export default function AISummarizerClient() {
  const [sourceText, setSourceText] = useState('')
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const summarizeText = async () => {
    setError('')
    setCopied(false)

    if (!sourceText.trim() || sourceText.trim().length < 30) {
      setError('Please paste the text you want summarized.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Summarize the following text into a concise overview and key takeaways.

Text:
${sourceText.trim()}

Output:
- One short summary paragraph
- 4 bullet point takeaways

Return only plain text, no markdown formatting.`,
          maxTokens: 800,
        }),
      })

      const data = await response.json()
      if (data.text) {
        setSummary(data.text)
      } else if (data.error) {
        setError(data.error)
      } else {
        setError('Unable to summarize the text. Please try again.')
      }
    } catch (err: any) {
      setError(err?.message || 'Network error while summarizing text.')
    } finally {
      setLoading(false)
    }
  }

  const copyText = () => {
    if (!summary) return
    navigator.clipboard.writeText(summary)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="ai-tool-section">
      <div className="ai-tool-grid">
        <div className="ai-tool-panel">
          <div className="form-group">
            <label>Text to Summarize</label>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Paste the article, report, or long text here"
              rows={10}
            />
          </div>

          {error && <div className="error-box">{error}</div>}

          <button onClick={summarizeText} disabled={loading} className="primary-btn">
            {loading ? 'Summarizing...' : 'Generate Summary'}
          </button>
        </div>

        <div className="ai-tool-output">
          <div className="output-header">
            <h3>Summary</h3>
            <button onClick={copyText} disabled={!summary} className="secondary-btn">
              {copied ? 'Copied' : 'Copy Summary'}
            </button>
          </div>
          <div className="output-box">
            {summary ? <pre>{summary}</pre> : <p>Paste long-form text above and get a concise summary with key takeaways.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
