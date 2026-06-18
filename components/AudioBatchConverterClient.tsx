'use client'

import { useState } from 'react'

export default function AudioBatchConverterClient() {
  const [files, setFiles] = useState<string[]>([])
  const [format, setFormat] = useState('mp3')

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Audio Batch Converter</h2>
      <div style={{ marginBottom: '20px' }}>
        <p>Convert multiple audio files at once to your desired format.</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Target Format:
          <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ marginLeft: '10px', padding: '5px' }}>
            <option value="mp3">MP3</option>
            <option value="wav">WAV</option>
            <option value="flac">FLAC</option>
            <option value="aac">AAC</option>
            <option value="ogg">OGG</option>
          </select>
        </label>
      </div>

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
        <p>Drag and drop audio files here or click to select</p>
        <small>Supported formats: MP3, WAV, FLAC, AAC, OGG</small>
      </div>

      <button
        style={{
          padding: '10px 20px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          width: '100%',
        }}
      >
        Convert All Files
      </button>
    </div>
  )
}
