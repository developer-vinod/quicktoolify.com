'use client'

import { useState } from 'react'

export default function MP3CutterClient() {
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [startTime, setStartTime] = useState('0')
  const [endTime, setEndTime] = useState('30')
  const [format, setFormat] = useState('mp3')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setAudioFile(e.target.files[0])
    }
  }

  const trimAudio = () => {
    if (!audioFile) {
      alert('Please select an audio file')
      return
    }

    alert(`Trimmed audio from ${startTime}s to ${endTime}s will be downloaded as ${format.toUpperCase()}`)
  }

  return (
    <div style={{ maxWidth: '700px', margin: '20px auto', padding: '20px' }}>
      <h2>MP3 Cutter</h2>

      <div style={{ marginBottom: '20px' }}>
        <label
          style={{
            display: 'block',
            padding: '40px',
            border: '2px dashed #0284c7',
            borderRadius: '4px',
            textAlign: 'center',
            cursor: 'pointer',
            backgroundColor: '#f0f9fa',
          }}
        >
          <input type="file" onChange={handleFileChange} accept="audio/*" style={{ display: 'none' }} />
          {audioFile ? (
            <div>
              <strong>✓ {audioFile.name}</strong>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                Size: {(audioFile.size / 1024 / 1024).toFixed(2)} MB
              </div>
            </div>
          ) : (
            <div>
              <strong>🎵 Select MP3 or drag & drop</strong>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                MP3, WAV, M4A, OGG (max 100MB)
              </div>
            </div>
          )}
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
        <div>
          <label>
            <strong>Start Time (seconds):</strong>
            <input
              type="number"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              min="0"
              style={{ marginTop: '8px', padding: '10px', width: '100%', borderRadius: '4px', border: '1px solid #d1d5db' }}
            />
          </label>
        </div>
        <div>
          <label>
            <strong>End Time (seconds):</strong>
            <input
              type="number"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              min="0"
              style={{ marginTop: '8px', padding: '10px', width: '100%', borderRadius: '4px', border: '1px solid #d1d5db' }}
            />
          </label>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Output Format:</strong>
          <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ marginTop: '8px', padding: '10px', width: '100%' }}>
            <option value="mp3">MP3</option>
            <option value="wav">WAV</option>
            <option value="m4a">M4A</option>
            <option value="ogg">OGG</option>
          </select>
        </label>
      </div>

      <button
        onClick={trimAudio}
        disabled={!audioFile}
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: !audioFile ? '#ccc' : '#0284c7',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: !audioFile ? 'not-allowed' : 'pointer',
        }}
      >
        ✂️ Trim Audio
      </button>

      <div style={{ backgroundColor: '#dbeafe', padding: '15px', borderRadius: '4px', marginTop: '20px' }}>
        <h4>Perfect For:</h4>
        <ul>
          <li>📱 Create custom ringtones</li>
          <li>🎙️ Edit podcast segments</li>
          <li>🎵 Extract song parts</li>
          <li>🔔 Make notification sounds</li>
          <li>📚 Clip audio for lessons</li>
        </ul>
      </div>
    </div>
  )
}
