"use client"
import React, { useState, useEffect } from 'react'

export default function TimestampConverterClient() {
  const [timestamp, setTimestamp] = useState(Math.floor(Date.now() / 1000).toString())
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16))
  const [result, setResult] = useState('')

  function convertTimestampToDate(ts: string) {
    const num = parseInt(ts)
    if (isNaN(num)) return
    const d = new Date(num * 1000)
    setDate(d.toISOString().slice(0, 16))
    setResult(d.toString())
  }

  function convertDateToTimestamp(dateStr: string) {
    if (!dateStr) return
    const d = new Date(dateStr)
    const ts = Math.floor(d.getTime() / 1000)
    setTimestamp(ts.toString())
    setResult(`Unix Timestamp: ${ts}`)
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Unix Timestamp Converter</h2>
      <p className="uploader-sub">Convert between Unix timestamps and human-readable dates instantly.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <div>
          <label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Unix Timestamp</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type="text"
              value={timestamp}
              onChange={e => {
                setTimestamp(e.target.value)
                convertTimestampToDate(e.target.value)
              }}
              className="j2p-input"
              placeholder="1718791200"
              style={{ flex: 1 }}
            />
            <button
              className="btn"
              onClick={() => {
                const ts = Math.floor(Date.now() / 1000)
                setTimestamp(ts.toString())
                convertTimestampToDate(ts.toString())
              }}
              style={{ padding: '8px 16px' }}
            >
              Now
            </button>
          </div>
          <p style={{ fontSize: '11px', color: '#666', marginTop: 4 }}>Seconds since Jan 1, 1970 UTC</p>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Date & Time</label>
          <input
            type="datetime-local"
            value={date}
            onChange={e => {
              setDate(e.target.value)
              convertDateToTimestamp(e.target.value)
            }}
            className="j2p-input"
          />
          <p style={{ fontSize: '11px', color: '#666', marginTop: 4 }}>Local date and time</p>
        </div>
      </div>

      {result && (
        <div style={{ padding: 16, background: '#f0f0f0', borderRadius: 8, marginBottom: 16 }}>
          <p style={{ margin: 0, marginBottom: 8 }}>
            <strong>{result}</strong>
          </p>
          <button
            className="btn"
            onClick={() => copyToClipboard(result)}
            style={{ padding: '6px 12px', fontSize: '12px' }}
          >
            📋 Copy
          </button>
        </div>
      )}

      <div style={{ padding: 12, background: '#e8f4f8', borderRadius: 8, fontSize: '12px', color: '#333' }}>
        <p>✓ Convert timestamp to date and vice versa</p>
        <p>✓ Display current Unix timestamp</p>
        <p>✓ Works with any timezone</p>
      </div>
    </section>
  )
}
