'use client'

import { useState } from 'react'

export default function CSVToJSONClient() {
  const [csv, setCSV] = useState('name,age,city\nJohn,30,New York\nJane,25,London')
  const [json, setJSON] = useState('')

  const convertCSVToJSON = () => {
    try {
      const lines = csv.trim().split('\n')
      if (lines.length < 2) {
        alert('CSV must have headers and at least one data row')
        return
      }

      const headers = lines[0].split(',').map((h) => h.trim())
      const jsonArray = []

      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map((v) => v.trim())
        const obj: any = {}

        headers.forEach((header, idx) => {
          obj[header] = values[idx] || ''
        })

        jsonArray.push(obj)
      }

      setJSON(JSON.stringify(jsonArray, null, 2))
    } catch (error) {
      alert('Error converting CSV to JSON')
    }
  }

  const downloadJSON = () => {
    const element = document.createElement('a')
    const file = new Blob([json], { type: 'application/json' })
    element.href = URL.createObjectURL(file)
    element.download = `data-${Date.now()}.json`
    element.click()
  }

  return (
    <div style={{ maxWidth: '900px', margin: '20px auto', padding: '20px' }}>
      <h2>CSV to JSON Converter</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div>
          <label>
            <strong>CSV Input:</strong>
            <textarea
              value={csv}
              onChange={(e) => setCSV(e.target.value)}
              placeholder="Paste CSV data here..."
              style={{
                marginTop: '8px',
                padding: '12px',
                width: '100%',
                minHeight: '200px',
                borderRadius: '4px',
                border: '1px solid #d1d5db',
                fontFamily: 'monospace',
                fontSize: '13px',
              }}
            />
          </label>
        </div>

        <div>
          <label>
            <strong>JSON Output:</strong>
            <textarea
              value={json}
              readOnly
              placeholder="JSON output will appear here..."
              style={{
                marginTop: '8px',
                padding: '12px',
                width: '100%',
                minHeight: '200px',
                borderRadius: '4px',
                border: '1px solid #d1d5db',
                fontFamily: 'monospace',
                fontSize: '13px',
                backgroundColor: '#f3f4f6',
              }}
            />
          </label>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
        <button
          onClick={convertCSVToJSON}
          style={{
            padding: '12px',
            backgroundColor: '#0284c7',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          📊 Convert to JSON
        </button>
        <button
          onClick={downloadJSON}
          disabled={!json}
          style={{
            padding: '12px',
            backgroundColor: !json ? '#ccc' : '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: !json ? 'not-allowed' : 'pointer',
          }}
        >
          📥 Download JSON
        </button>
      </div>
    </div>
  )
}
