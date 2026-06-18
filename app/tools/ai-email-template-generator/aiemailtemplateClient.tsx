'use client'

import { useState } from 'react'

export default function AIEmailTemplateClient() {
  const [emailType, setEmailType] = useState('marketing')
  const [subject, setSubject] = useState('')
  const [template, setTemplate] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateTemplate = async () => {
    if (!subject.trim()) {
      alert('Please enter an email subject')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Create a professional ${emailType} email template with:
Subject: ${subject}

Generate:
1. Subject Line (create a compelling one if needed)
2. Opening (greeting and hook)
3. Body (main content and value proposition)
4. Call-to-Action (compelling CTA)
5. Closing (professional sign-off)

Make it:
- Professional and engaging
- Mobile-friendly formatting
- Clear hierarchy
- Action-oriented`,
          maxTokens: 800,
        }),
      })

      const data = await response.json()
      if (data.content) {
        setTemplate(data.content)
      }
    } catch (error) {
      alert('Error generating template')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (template) {
      navigator.clipboard.writeText(template)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>AI Email Template Generator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Email Type:</strong>
          <select
            value={emailType}
            onChange={(e) => setEmailType(e.target.value)}
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          >
            <option value="marketing">Marketing Campaign</option>
            <option value="newsletter">Newsletter</option>
            <option value="welcome">Welcome Series</option>
            <option value="promotional">Promotional Offer</option>
            <option value="feedback">Feedback Request</option>
            <option value="followup">Follow-up</option>
          </select>
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Email Subject or Purpose:</strong>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., New product launch, Special discount, Weekly tips"
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          />
        </label>
      </div>

      <button
        onClick={generateTemplate}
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
        {loading ? 'Generating...' : 'Generate Email Template'}
      </button>

      {template && (
        <div style={{ backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '4px' }}>
          <h3>Email Template</h3>
          <div
            style={{
              backgroundColor: 'white',
              padding: '15px',
              borderRadius: '4px',
              minHeight: '200px',
              marginBottom: '12px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              lineHeight: '1.6',
              fontFamily: 'monospace',
              fontSize: '13px',
            }}
          >
            {template}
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
            {copied ? 'Copied!' : 'Copy Template'}
          </button>
        </div>
      )}
    </div>
  )
}
