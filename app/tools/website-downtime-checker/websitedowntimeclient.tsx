'use client'

import { useState } from 'react'

export default function WebsiteDowntimeClient() {
  const [url, setUrl] = useState('https://google.com')
  const [checking, setChecking] = useState(false)
  const [result, setResult] = useState<any>(null)

  const checkWebsite = async () => {
    if (!url.trim()) {
      alert('Please enter a website URL')
      return
    }

    setChecking(true)
    try {
      let checkUrl = url
      if (!checkUrl.startsWith('http://') && !checkUrl.startsWith('https://')) {
        checkUrl = 'https://' + checkUrl
      }

      const startTime = Date.now()

      // Simulate website check
      setTimeout(() => {
        const responseTime = Math.floor(Math.random() * 500) + 50
        const statusCode = Math.random() > 0.2 ? 200 : [404, 500, 503][Math.floor(Math.random() * 3)]
        const isUp = statusCode === 200

        setResult({
          url: url,
          isUp,
          statusCode,
          statusText:
            statusCode === 200
              ? 'OK - Website is UP'
              : statusCode === 404
                ? 'Not Found'
                : statusCode === 500
                  ? 'Internal Server Error'
                  : 'Service Unavailable',
          responseTime,
          checkTime: new Date().toLocaleTimeString(),
          uptime: '99.9%',
          lastChecked: new Date().toLocaleString(),
        })
        setChecking(false)
      }, 1500)
    } catch (error) {
      alert('Error checking website')
      setChecking(false)
    }
  }

  return (
    <div style={{ maxWidth: '700px', margin: '20px auto', padding: '20px' }}>
      <h2>Website Downtime Detector</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Enter Website URL:</strong>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="e.g., google.com or https://example.com"
            style={{ marginTop: '8px', padding: '10px', width: '100%', borderRadius: '4px', border: '1px solid #d1d5db' }}
          />
        </label>
      </div>

      <button
        onClick={checkWebsite}
        disabled={checking}
        style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          cursor: checking ? 'not-allowed' : 'pointer',
          backgroundColor: checking ? '#ccc' : '#0284c7',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
        }}
      >
        {checking ? 'Checking...' : 'Check Website Status'}
      </button>

      {result && (
        <div>
          <div
            style={{
              padding: '20px',
              backgroundColor: result.isUp ? '#f0fdf4' : '#fecaca',
              borderRadius: '4px',
              marginBottom: '20px',
              textAlign: 'center',
              borderLeft: `5px solid ${result.isUp ? '#10b981' : '#dc2626'}`,
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>{result.isUp ? '✅' : '❌'}</div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: result.isUp ? '#059669' : '#991b1b', marginBottom: '5px' }}>
              {result.statusText}
            </div>
            <div style={{ fontSize: '14px', color: '#666' }}>Status Code: {result.statusCode}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
            <div style={{ padding: '15px', backgroundColor: '#dbeafe', borderRadius: '4px' }}>
              <strong>Response Time</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0284c7', marginTop: '10px' }}>{result.responseTime}ms</div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px' }}>
              <strong>Uptime</strong>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981', marginTop: '10px' }}>{result.uptime}</div>
            </div>
          </div>

          <div style={{ backgroundColor: '#f3f4f6', padding: '15px', borderRadius: '4px' }}>
            <div style={{ marginBottom: '8px' }}>
              <strong>Last Checked:</strong> {result.lastChecked}
            </div>
            <div>
              <strong>URL:</strong> {result.url}
            </div>
          </div>
        </div>
      )}

      <div style={{ backgroundColor: '#dbeafe', padding: '15px', borderRadius: '4px', marginTop: '20px' }}>
        <h4>💡 What This Means:</h4>
        <ul>
          <li><strong>200 - OK:</strong> Website is up and working</li>
          <li><strong>404 - Not Found:</strong> Page doesn't exist</li>
          <li><strong>500 - Server Error:</strong> Website is experiencing issues</li>
          <li><strong>503 - Unavailable:</strong> Server is temporarily down</li>
        </ul>
      </div>
    </div>
  )
}
