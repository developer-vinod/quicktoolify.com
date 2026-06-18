'use client'

import { useState } from 'react'

export default function AIFAQGeneratorClient() {
  const [topic, setTopic] = useState('')
  const [faqs, setFaqs] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateFAQs = async () => {
    if (!topic.trim()) {
      alert('Please enter a topic')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate 10 relevant FAQ questions and answers for:
Topic: ${topic}

Format as:
Q1: [Question]
A1: [Answer]

Q2: [Question]
A2: [Answer]

(Continue for 10 Q&A pairs)

Make Q&As:
- Practical and helpful
- SEO-optimized
- Clear and concise
- Address common concerns
- Include relevant keywords naturally`,
          maxTokens: 1500,
        }),
      })

      const data = await response.json()
      if (data.content) {
        setFaqs(data.content)
      }
    } catch (error) {
      alert('Error generating FAQs')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (faqs) {
      navigator.clipboard.writeText(faqs)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>AI FAQ Generator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Topic or Product:</strong>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Cloud storage service, online learning platform, productivity tool"
            style={{ marginTop: '8px', padding: '10px', width: '100%', minHeight: '60px' }}
          />
        </label>
      </div>

      <button
        onClick={generateFAQs}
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
        {loading ? 'Generating...' : 'Generate FAQ Section'}
      </button>

      {faqs && (
        <div style={{ backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '4px' }}>
          <h3>Generated FAQs</h3>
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
              fontFamily: 'monospace',
              fontSize: '13px',
            }}
          >
            {faqs}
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
            {copied ? 'Copied!' : 'Copy FAQs'}
          </button>
        </div>
      )}
    </div>
  )
}
