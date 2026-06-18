'use client'

import { useState } from 'react'

export default function TextSentimentClient() {
  const [text, setText] = useState('')
  const [analysis, setAnalysis] = useState<any>(null)

  const analyzeSentiment = () => {
    if (!text.trim()) {
      alert('Please enter text to analyze')
      return
    }

    const positive = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'love', 'fantastic', 'best', 'awesome', 'happy']
    const negative = ['bad', 'terrible', 'awful', 'hate', 'horrible', 'worst', 'sad', 'angry', 'disappointing', 'poor']

    const lowerText = text.toLowerCase()
    let posCount = 0
    let negCount = 0

    positive.forEach((word) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi')
      posCount += (lowerText.match(regex) || []).length
    })

    negative.forEach((word) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi')
      negCount += (lowerText.match(regex) || []).length
    })

    const total = posCount + negCount
    let sentiment = 'Neutral'
    let color = '#6b7280'
    let score = 0

    if (total > 0) {
      score = Math.round((posCount / total) * 100)
      if (score > 60) {
        sentiment = 'Positive'
        color = '#10b981'
      } else if (score < 40) {
        sentiment = 'Negative'
        color = '#dc2626'
      }
    }

    setAnalysis({
      sentiment,
      color,
      score,
      positive: posCount,
      negative: negCount,
      neutral: total === 0 ? text.split(' ').length : 0,
      wordCount: text.split(/\s+/).length,
    })
  }

  return (
    <div style={{ maxWidth: '700px', margin: '20px auto', padding: '20px' }}>
      <h2>Text Sentiment Analyzer</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Enter Text:</strong>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here..."
            style={{
              marginTop: '8px',
              padding: '15px',
              width: '100%',
              minHeight: '150px',
              borderRadius: '4px',
              border: '1px solid #d1d5db',
            }}
          />
        </label>
      </div>

      <button
        onClick={analyzeSentiment}
        style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          backgroundColor: '#0284c7',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
      >
        🔍 Analyze Sentiment
      </button>

      {analysis && (
        <div>
          <div style={{ padding: '20px', backgroundColor: analysis.color, color: 'white', borderRadius: '4px', marginBottom: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '10px' }}>{analysis.sentiment}</div>
            <div style={{ fontSize: '18px' }}>Sentiment Score: {analysis.score}%</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '20px' }}>
            <div style={{ padding: '12px', backgroundColor: '#f0fdf4', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#10b981' }}>{analysis.positive}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Positive</div>
            </div>
            <div style={{ padding: '12px', backgroundColor: '#fecaca', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#dc2626' }}>{analysis.negative}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Negative</div>
            </div>
            <div style={{ padding: '12px', backgroundColor: '#f3f4f6', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#6b7280' }}>{analysis.wordCount}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Words</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
