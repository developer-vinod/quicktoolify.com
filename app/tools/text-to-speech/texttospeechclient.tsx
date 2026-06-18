"use client"
import React, { useState, useRef } from 'react'

interface Voice {
  name: string
  lang: string
}

export default function TextToSpeechClient() {
  const [text, setText] = useState('Type something to hear it spoken.')
  const [selectedVoice, setSelectedVoice] = useState(0)
  const [rate, setRate] = useState(1)
  const [pitch, setPitch] = useState(1)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [isPlaying, setIsPlaying] = useState(false)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  React.useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices()
      setVoices(availableVoices)
    }

    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
  }, [])

  function speak() {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.voice = voices[selectedVoice] || null
    utterance.rate = rate
    utterance.pitch = pitch
    utterance.onstart = () => setIsPlaying(true)
    utterance.onend = () => setIsPlaying(false)
    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }

  function stop() {
    window.speechSynthesis.cancel()
    setIsPlaying(false)
  }

  function downloadAsAudio() {
    alert('To download, please use your browser\'s screen recording feature or use a third-party service.')
  }

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Text to Speech Converter</h2>
      <p className="uploader-sub">Convert your text into natural speech with multiple voices and languages.</p>

      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>
          Text to Speak
        </label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          className="j2p-input"
          style={{ minHeight: 100, resize: 'vertical', fontFamily: 'inherit' }}
          placeholder="Enter text to convert to speech..."
        />
        <p style={{ fontSize: '12px', color: '#666', marginTop: 4 }}>
          {text.length} characters · {text.split(/\s+/).filter(w => w.length > 0).length} words
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 16 }}>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 'bold', fontSize: '14px' }}>Voice</label>
          <select value={selectedVoice} onChange={e => setSelectedVoice(Number(e.target.value))} className="j2p-input">
            {voices.length === 0 ? (
              <option>Loading voices...</option>
            ) : (
              voices.map((voice, idx) => (
                <option key={idx} value={idx}>
                  {voice.name} ({voice.lang})
                </option>
              ))
            )}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 'bold', fontSize: '14px' }}>
            Speed: {rate.toFixed(1)}x
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={rate}
            onChange={e => setRate(parseFloat(e.target.value))}
            className="j2p-input"
            style={{ cursor: 'pointer' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 'bold', fontSize: '14px' }}>Pitch: {pitch.toFixed(1)}</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={pitch}
            onChange={e => setPitch(parseFloat(e.target.value))}
            className="j2p-input"
            style={{ cursor: 'pointer' }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button className="btn" onClick={speak} style={{ flex: 1, padding: '10px 20px' }} disabled={text.length === 0}>
          {isPlaying ? '⏸ Playing...' : '▶ Speak'}
        </button>
        <button className="btn" onClick={stop} style={{ flex: 1, padding: '10px 20px' }} disabled={!isPlaying}>
          ⏹ Stop
        </button>
      </div>

      <div style={{ marginTop: 20, padding: 12, background: '#e8f4f8', borderRadius: 8, fontSize: '12px', color: '#333' }}>
        <p>✓ Multiple languages and voices available</p>
        <p>✓ Adjust speed and pitch for natural sound</p>
        <p>✓ Works offline in your browser</p>
        <p>✓ Completely free, no sign-up required</p>
      </div>
    </section>
  )
}
