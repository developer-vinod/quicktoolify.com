'use client'

import { useState } from 'react'

export default function DuplicateFileFinderClient() {
  const [files, setFiles] = useState<string[]>([])
  const [duplicates, setDuplicates] = useState<string[][]>([])

  const handleScan = () => {
    // Placeholder logic
    setDuplicates([])
  }

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Duplicate File Finder</h2>
      <p>Find and remove duplicate files from your device.</p>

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
        <p>Drag and drop files here or click to select</p>
        <small>Scans files by size and content hash</small>
      </div>

      <button
        onClick={handleScan}
        style={{
          padding: '10px 20px',
          marginBottom: '20px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          width: '100%',
        }}
      >
        Scan for Duplicates
      </button>

      {duplicates.length > 0 && (
        <div style={{ backgroundColor: '#fff3cd', padding: '15px', borderRadius: '4px', marginBottom: '20px' }}>
          <h3>Found {duplicates.length} duplicate groups</h3>
          {duplicates.map((group, i) => (
            <div key={i} style={{ marginBottom: '10px', padding: '10px', backgroundColor: 'white', borderRadius: '4px' }}>
              <strong>Group {i + 1}:</strong>
              {group.map((file, j) => (
                <p key={j} style={{ margin: '5px 0 5px 20px' }}>
                  {file}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}

      {files.length === 0 && duplicates.length === 0 && (
        <p style={{ color: '#666', fontStyle: 'italic', textAlign: 'center' }}>No files selected yet</p>
      )}
    </div>
  )
}
