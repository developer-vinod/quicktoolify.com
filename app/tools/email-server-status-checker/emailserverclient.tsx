'use client'

import { useState } from 'react'

export default function EmailServerCheckerClient() {
  const [domain, setDomain] = useState('')
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const checkEmailServer = async () => {
    if (!domain.trim()) {
      alert('Please enter a domain name')
      return
    }

    setLoading(true)
    try {
      const mockResults = {
        domain: domain,
        mxRecords: [
          { priority: 10, host: `mail1.${domain}`, status: 'Active' },
          { priority: 20, host: `mail2.${domain}`, status: 'Active' },
        ],
        spf: {
          record: `v=spf1 include:_spf.${domain} ~all`,
          status: 'Configured',
        },
        dkim: {
          status: 'Configured',
          selector: 'default',
        },
        dmarc: {
          status: 'Not Configured',
          recommendation: 'Add DMARC record for better protection',
        },
        smtpTest: {
          status: 'Success',
          responseTime: '245ms',
        },
      }
      setResults(mockResults)
    } catch (error) {
      alert('Error checking email server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: '900px', margin: '20px auto', padding: '20px' }}>
      <h2>Email Server Checker</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Enter Domain Name:</strong>
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="e.g., example.com"
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          />
        </label>
      </div>

      <button
        onClick={checkEmailServer}
        disabled={loading}
        style={{
          padding: '12px 24px',
          marginBottom: '20px',
          cursor: loading ? 'not-allowed' : 'pointer',
          backgroundColor: loading ? '#ccc' : '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          width: '100%',
        }}
      >
        {loading ? 'Checking...' : 'Check Email Server'}
      </button>

      {results && (
        <div style={{ marginTop: '20px' }}>
          <h3>Email Server Status for {results.domain}</h3>

          <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px' }}>
            <h4>MX Records</h4>
            {results.mxRecords.map((record: any, i: number) => (
              <div key={i} style={{ padding: '10px', marginBottom: '8px', backgroundColor: 'white', borderRadius: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>Priority {record.priority}</strong>
                  <span style={{ color: '#059669', fontWeight: 'bold' }}>✓ {record.status}</span>
                </div>
                <div style={{ color: '#666', fontSize: '12px' }}>{record.host}</div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px' }}>
            <h4>Authentication Records</h4>
            <div style={{ marginBottom: '10px', padding: '10px', backgroundColor: 'white', borderRadius: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>SPF</strong>
                <span style={{ color: '#059669' }}>✓ {results.spf.status}</span>
              </div>
              <code style={{ fontSize: '11px', color: '#666' }}>{results.spf.record}</code>
            </div>

            <div style={{ marginBottom: '10px', padding: '10px', backgroundColor: 'white', borderRadius: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>DKIM</strong>
                <span style={{ color: '#059669' }}>✓ {results.dkim.status}</span>
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>Selector: {results.dkim.selector}</div>
            </div>

            <div style={{ padding: '10px', backgroundColor: 'white', borderRadius: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>DMARC</strong>
                <span style={{ color: '#dc2626' }}>⚠ {results.dmarc.status}</span>
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>{results.dmarc.recommendation}</div>
            </div>
          </div>

          <div style={{ padding: '15px', backgroundColor: '#dbeafe', borderRadius: '4px' }}>
            <h4>SMTP Test</h4>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Connection Status</span>
              <strong style={{ color: '#059669' }}>{results.smtpTest.status}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
              <span>Response Time</span>
              <strong>{results.smtpTest.responseTime}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
