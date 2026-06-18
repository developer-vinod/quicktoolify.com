'use client'

import { useState } from 'react'

export default function DocumentMergerClient() {
  const [files, setFiles] = useState<string[]>([])

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Document Merger</h2>
      <p>Merge multiple PDF and document files into a single file.</p>

      <div
        style={{
          border: '2px dashed #007bff',
          borderRadius: '4px',
          padding: '40px',
          textAlign: 'center',
          marginBottom: '20px',
          backgroundColor: '#f0f8ff',
        }}
      >
        <p>Drag and drop documents here or click to select</p>
        <small>Supported formats: PDF, DOC, DOCX, XLSX</small>
      </div>

      {files.length === 0 && (
        <p style={{ color: '#666', fontStyle: 'italic', textAlign: 'center' }}>No files selected yet</p>
      )}

      {files.length > 0 && (
        <div style={{ marginBottom: '20px', backgroundColor: '#f0f0f0', padding: '15px', borderRadius: '4px' }}>
          <h3>Selected Files ({files.length})</h3>
          <ul>
            {files.map((file, i) => (
              <li key={i}>{file}</li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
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
          Select Files
        </button>
        <button
          style={{
            padding: '10px 20px',
            cursor: 'pointer',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            opacity: files.length > 0 ? 1 : 0.5,
            pointerEvents: files.length > 0 ? 'auto' : 'none',
          }}
        >
          Merge Documents
        </button>
      </div>
    </div>
  )
}
