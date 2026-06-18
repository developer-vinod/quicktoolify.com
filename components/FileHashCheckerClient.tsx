'use client'

import { useState } from 'react'

export default function FileHashCheckerClient() {
  const [hash, setHash] = useState('')
  const [algorithm, setAlgorithm] = useState('sha256')
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (hash) {
      navigator.clipboard.writeText(hash)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>File Hash Checker</h2>
      <p>Calculate and verify file hashes using various algorithms.</p>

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
        <p>Drag and drop a file here or click to select</p>
        <small>Supports all file types</small>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Hash Algorithm:
          <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} style={{ marginLeft: '10px', padding: '5px' }}>
            <option value="md5">MD5</option>
            <option value="sha1">SHA-1</option>
            <option value="sha256">SHA-256</option>
            <option value="sha512">SHA-512</option>
          </select>
        </label>
      </div>

      {hash && (
        <div style={{ backgroundColor: '#f0f0f0', padding: '15px', borderRadius: '4px', marginBottom: '20px' }}>
          <p>
            <strong>{algorithm.toUpperCase()} Hash:</strong>
          </p>
          <code
            style={{
              display: 'block',
              wordBreak: 'break-all',
              padding: '10px',
              backgroundColor: 'white',
              borderRadius: '4px',
              marginBottom: '10px',
              fontSize: '12px',
            }}
          >
            {hash}
          </code>
          <button
            onClick={handleCopy}
            style={{
              padding: '8px 16px',
              cursor: 'pointer',
              backgroundColor: copied ? '#28a745' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              width: '100%',
            }}
          >
            {copied ? 'Copied!' : 'Copy Hash'}
          </button>
        </div>
      )}
    </div>
  )
}
