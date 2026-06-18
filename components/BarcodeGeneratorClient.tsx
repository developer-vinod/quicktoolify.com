'use client'

import { useState } from 'react'

export default function BarcodeGeneratorClient() {
  const [text, setText] = useState('123456789')
  const [format, setFormat] = useState('code128')

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Barcode Generator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Text to Encode:
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text or numbers"
            style={{ marginLeft: '10px', padding: '8px', width: '250px' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Barcode Format:
          <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ marginLeft: '10px', padding: '5px' }}>
            <option value="code128">Code 128</option>
            <option value="code39">Code 39</option>
            <option value="ean13">EAN 13</option>
            <option value="ean8">EAN 8</option>
            <option value="upca">UPC-A</option>
          </select>
        </label>
      </div>

      <div
        style={{
          padding: '30px',
          backgroundColor: '#f5f5f5',
          borderRadius: '4px',
          textAlign: 'center',
          marginBottom: '20px',
          minHeight: '150px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>Barcode Preview</div>
        <div style={{ fontSize: '18px', fontFamily: 'monospace', letterSpacing: '2px' }}>|||| || ||||</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <button
          style={{
            padding: '10px 20px',
            cursor: 'pointer',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
          }}
        >
          Download PNG
        </button>
        <button
          style={{
            padding: '10px 20px',
            cursor: 'pointer',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
          }}
        >
          Download SVG
        </button>
      </div>
    </div>
  )
}
