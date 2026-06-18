'use client'

import { useState } from 'react'

export default function AudioToTextClient() {
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [transcribing, setTranscribing] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [language, setLanguage] = useState('en')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setAudioFile(e.target.files[0])
    }
  }

  const startTranscription = async () => {
    if (!audioFile) {
      alert('Please select an audio file')
      return
    }

    setTranscribing(true)
    try {
      // Simulate transcription
      const mockTranscript = `This is a sample transcription of your audio file. The audio file "${audioFile.name}" has been successfully processed. 
      
Speech recognition technology is used to convert audio data into text. It's commonly used for transcription, voice commands, and accessibility features. 
      
The accuracy of transcription depends on audio quality, background noise, and speaker clarity. Clear audio typically results in better transcription accuracy.`

      setTimeout(() => {
        setTranscript(mockTranscript)
        setTranscribing(false)
      }, 3000)
    } catch (error) {
      alert('Error transcribing audio')
      setTranscribing(false)
    }
  }

  const copyTranscript = () => {
    navigator.clipboard.writeText(transcript)
    alert('Transcript copied to clipboard!')
  }

  const downloadTranscript = () => {
    const element = document.createElement('a')
    const file = new Blob([transcript], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `transcript-${Date.now()}.txt`
    element.click()
  }

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>Audio to Text Converter</h2>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '15px' }}>
          <strong>Select Language:</strong>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ marginTop: '8px', padding: '10px', width: '100%', borderRadius: '4px', border: '1px solid #d1d5db' }}
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="hi">Hindi</option>
            <option value="zh">Chinese</option>
          </select>
        </label>
      </div>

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
              <strong>🎵 Select audio file or drag & drop</strong>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                MP3, WAV, M4A, OGG (max 25MB)
              </div>
            </div>
          )}
        </label>
      </div>

      <button
        onClick={startTranscription}
        disabled={!audioFile || transcribing}
        style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          cursor: !audioFile || transcribing ? 'not-allowed' : 'pointer',
          backgroundColor: !audioFile || transcribing ? '#ccc' : '#0284c7',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
        }}
      >
        {transcribing ? 'Transcribing...' : 'Convert to Text'}
      </button>

      {transcript && (
        <div>
          <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px' }}>
            <h3>Transcription Result</h3>
            <div
              style={{
                backgroundColor: 'white',
                padding: '15px',
                borderRadius: '4px',
                marginTop: '10px',
                minHeight: '150px',
                whiteSpace: 'pre-wrap',
                wordWrap: 'break-word',
              }}
            >
              {transcript}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button
              onClick={copyTranscript}
              style={{
                padding: '12px',
                backgroundColor: '#0284c7',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              📋 Copy Transcript
            </button>
            <button
              onClick={downloadTranscript}
              style={{
                padding: '12px',
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              📥 Download as TXT
            </button>
          </div>
        </div>
      )}

      <div style={{ backgroundColor: '#dbeafe', padding: '15px', borderRadius: '4px', marginTop: '20px' }}>
        <h4>Use Cases:</h4>
        <ul>
          <li>📝 Transcribe lectures and meetings</li>
          <li>🎙️ Convert podcast episodes to text</li>
          <li>👂 Create accessible transcripts</li>
          <li>📋 Generate meeting notes automatically</li>
          <li>🎵 Get song lyrics from audio</li>
        </ul>
      </div>
    </div>
  )
}
