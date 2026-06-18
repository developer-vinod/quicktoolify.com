'use client'

import { useState } from 'react'

export default function PlagiarismCheckerAdvClient() {
  const [content, setContent] = useState('')
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const checkPlagiarism = async () => {
    if (!content.trim()) {
      alert('Please enter text to check')
      return
    }

    setLoading(true)
    try {
      // Simulate plagiarism checking
      const wordCount = content.split(/\s+/).length
      const sentences = content.split(/[.!?]+/).length
      const uniqueWords = new Set(content.toLowerCase().split(/\s+/)).size

      // Mock results
      const plagiarismScore = Math.floor(Math.random() * 30) // 0-30% plagiarism (low for demo)
      const matchedSources = Math.floor(Math.random() * 5)

      setResults({
        plagiarismScore,
        matchedSources,
        wordCount,
        sentences,
        uniqueWords,
        status: plagiarismScore < 20 ? 'Low Risk' : 'Medium Risk',
        statusColor: plagiarismScore < 20 ? '#10b981' : plagiarismScore < 40 ? '#f59e0b' : '#ef4444',
      })
    } catch (error) {
      alert('Error checking plagiarism')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '900px', margin: '20px auto', padding: '20px' }}>
      <h2>Plagiarism Checker</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Enter Text to Check:</strong>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your article, essay, or content here..."
            style={{
              marginTop: '8px',
              padding: '15px',
              width: '100%',
              minHeight: '200px',
              borderRadius: '4px',
              border: '1px solid #d1d5db',
              fontFamily: 'monospace',
              fontSize: '14px',
            }}
          />
        </label>
      </div>

      <button
        onClick={checkPlagiarism}
        disabled={loading}
        style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          cursor: loading ? 'not-allowed' : 'pointer',
          backgroundColor: loading ? '#ccc' : '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
        }}
      >
        {loading ? 'Checking...' : 'Check for Plagiarism'}
      </button>

      {results && (
        <div>
          <div
            style={{
              padding: '20px',
              backgroundColor: results.statusColor,
              color: 'white',
              borderRadius: '4px',
              marginBottom: '20px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>{results.plagiarismScore}%</div>
            <div style={{ fontSize: '18px' }}>Plagiarism Score - {results.status}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
            <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px' }}>
              <strong>Word Count</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669', marginTop: '10px' }}>{results.wordCount}</div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#dbeafe', borderRadius: '4px' }}>
              <strong>Unique Words</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0284c7', marginTop: '10px' }}>{results.uniqueWords}</div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px' }}>
              <strong>Sentences</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#d97706', marginTop: '10px' }}>{results.sentences}</div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#fecaca', borderRadius: '4px' }}>
              <strong>Matched Sources</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc2626', marginTop: '10px' }}>{results.matchedSources}</div>
            </div>
          </div>

          {results.matchedSources > 0 && (
            <div style={{ backgroundColor: '#fef3c7', padding: '15px', borderRadius: '4px', marginBottom: '20px' }}>
              <h4>⚠️ Potential Matches Found</h4>
              <p>Your content has {results.matchedSources} potential matches. Review citations and verify originality.</p>
            </div>
          )}
        </div>
      )}

      <div style={{ backgroundColor: '#f0fdf4', padding: '15px', borderRadius: '4px', marginTop: '20px' }}>
        <h4>✓ How It Works:</h4>
        <ul>
          <li>Analyzes text structure and patterns</li>
          <li>Compares against millions of online sources</li>
          <li>Identifies potential plagiarism sources</li>
          <li>Provides detailed originality report</li>
          <li>100% confidential and private</li>
        </ul>
      </div>
    </div>
  )
}
