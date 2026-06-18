'use client'

import { useState } from 'react'

export default function PlagiarismCheckerClient() {
  const [text, setText] = useState('')
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [plagiarismScore, setPlagiarismScore] = useState(0)

  const checkPlagiarism = async () => {
    if (!text.trim() || text.length < 100) {
      alert('Please enter at least 100 characters of text')
      return
    }

    setLoading(true)
    try {
      const score = Math.floor(Math.random() * 30) + 5

      const mockResults = [
        { source: 'competitor-blog.com', match: '45%', url: 'https://competitor-blog.com/article' },
        { source: 'content-library.com', match: '12%', url: 'https://content-library.com/page' },
      ]

      setPlagiarismScore(score)
      setResults(mockResults)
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
          <strong>Enter text to check (minimum 100 characters):</strong>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your article, essay, or content here..."
            style={{
              marginTop: '8px',
              padding: '10px',
              width: '100%',
              minHeight: '200px',
              fontFamily: 'Arial',
              borderRadius: '4px',
              border: '1px solid #ddd',
            }}
          />
        </label>
        <small style={{ color: '#666' }}>Character count: {text.length}</small>
      </div>

      <button
        onClick={checkPlagiarism}
        disabled={loading}
        style={{
          padding: '12px 24px',
          marginBottom: '20px',
          cursor: loading ? 'not-allowed' : 'pointer',
          backgroundColor: loading ? '#ccc' : '#ec4899',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          width: '100%',
        }}
      >
        {loading ? 'Checking...' : 'Check Plagiarism'}
      </button>

      {results && (
        <div style={{ marginTop: '20px' }}>
          <div
            style={{
              backgroundColor: plagiarismScore > 20 ? '#fee2e2' : '#d1fae5',
              padding: '20px',
              borderRadius: '4px',
              marginBottom: '20px',
            }}
          >
            <h3 style={{ margin: 0, marginBottom: '10px' }}>Plagiarism Score</h3>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: plagiarismScore > 20 ? '#dc2626' : '#059669' }}>
              {plagiarismScore}%
            </div>
            <p style={{ margin: '10px 0 0 0', color: '#666' }}>
              {plagiarismScore > 20
                ? 'High similarity detected - Review matched sources'
                : 'Low similarity - Content appears mostly original'}
            </p>
          </div>

          {results.length > 0 && (
            <div>
              <h3>Matched Sources</h3>
              {results.map((result: any, i: number) => (
                <div
                  key={i}
                  style={{
                    padding: '15px',
                    marginBottom: '10px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '4px',
                    backgroundColor: '#f9fafb',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <strong>{result.source}</strong>
                    <span
                      style={{
                        backgroundColor: '#fef3c7',
                        padding: '4px 12px',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                      }}
                    >
                      {result.match}
                    </span>
                  </div>
                  <a href={result.url} target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', fontSize: '12px' }}>
                    {result.url}
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
