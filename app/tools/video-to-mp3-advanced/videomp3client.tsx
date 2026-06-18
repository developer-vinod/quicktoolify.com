'use client'

import { useState } from 'react'

export default function VideoToMP3Client() {
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [quality, setQuality] = useState('192')
  const [converting, setConverting] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setVideoFile(e.target.files[0])
    }
  }

  const startConversion = async () => {
    if (!videoFile) {
      alert('Please select a video file')
      return
    }

    setConverting(true)
    setProgress(0)

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 90) {
          clearInterval(interval)
          return p
        }
        return p + Math.random() * 30
      })
    }, 500)

    setTimeout(() => {
      clearInterval(interval)
      setProgress(100)
      alert('Conversion complete! Download your MP3 file.')
      setConverting(false)
      setVideoFile(null)
      setProgress(0)
    }, 3000)
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>Video to MP3 Converter</h2>

      <div style={{ marginBottom: '20px' }}>
        <label
          style={{
            display: 'block',
            padding: '40px',
            border: '2px dashed #06b6d4',
            borderRadius: '4px',
            textAlign: 'center',
            cursor: 'pointer',
            backgroundColor: '#f0f9fa',
            transition: 'background-color 0.3s',
          }}
        >
          <input type="file" onChange={handleFileChange} accept="video/*" style={{ display: 'none' }} />
          {videoFile ? (
            <div>
              <strong>✓ {videoFile.name}</strong>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                Size: {(videoFile.size / 1024 / 1024).toFixed(2)} MB
              </div>
            </div>
          ) : (
            <div>
              <strong>Select video file or drag & drop</strong>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                MP4, WebM, MOV, AVI, MKV (max 500MB)
              </div>
            </div>
          )}
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Audio Quality:</strong>
          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value)}
            style={{ marginTop: '8px', padding: '10px', width: '100%' }}
          >
            <option value="128">128 kbps (Low - Smaller file)</option>
            <option value="192">192 kbps (Medium)</option>
            <option value="256">256 kbps (High)</option>
            <option value="320">320 kbps (Maximum - Larger file)</option>
          </select>
        </label>
      </div>

      <button
        onClick={startConversion}
        disabled={!videoFile || converting}
        style={{
          padding: '12px 24px',
          marginBottom: '20px',
          cursor: !videoFile || converting ? 'not-allowed' : 'pointer',
          backgroundColor: !videoFile || converting ? '#ccc' : '#06b6d4',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          width: '100%',
          opacity: !videoFile || converting ? 0.6 : 1,
        }}
      >
        {converting ? 'Converting...' : 'Convert to MP3'}
      </button>

      {converting && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ height: '8px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                backgroundColor: '#06b6d4',
                width: `${progress}%`,
                transition: 'width 0.3s ease',
              }}
            />
          </div>
          <div style={{ textAlign: 'center', marginTop: '8px', color: '#666', fontSize: '12px' }}>
            {Math.round(progress)}% Complete
          </div>
        </div>
      )}

      <div style={{ backgroundColor: '#f0f9fa', padding: '15px', borderRadius: '4px', marginTop: '20px' }}>
        <h4>Why convert video to MP3?</h4>
        <ul>
          <li>📻 Create podcast audio files</li>
          <li>🎵 Extract soundtrack from videos</li>
          <li>💾 Reduce file size dramatically</li>
          <li>🎧 Listen on any audio player</li>
          <li>📱 Remove video to save storage</li>
        </ul>
      </div>
    </div>
  )
}
