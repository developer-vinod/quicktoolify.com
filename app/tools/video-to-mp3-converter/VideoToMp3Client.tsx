'use client'

import { useState, useRef } from 'react'

const QUALITY_OPTIONS = [
  { label: '64 kbps (Small, speech)', value: 64000 },
  { label: '128 kbps (Standard)', value: 128000 },
  { label: '192 kbps (Good quality)', value: 192000 },
  { label: '320 kbps (Maximum quality)', value: 320000 },
]

function audioBufferToWav(buffer: AudioBuffer): ArrayBuffer {
  const numCh = buffer.numberOfChannels
  const sr = buffer.sampleRate
  const len = buffer.length
  const ab = new ArrayBuffer(44 + len * numCh * 2)
  const view = new DataView(ab)
  const ws = (o: number, s: string) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)) }
  ws(0, 'RIFF'); view.setUint32(4, 36 + len * numCh * 2, true); ws(8, 'WAVE')
  ws(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true)
  view.setUint16(22, numCh, true); view.setUint32(24, sr, true)
  view.setUint32(28, sr * numCh * 2, true); view.setUint16(32, numCh * 2, true)
  view.setUint16(34, 16, true); ws(36, 'data'); view.setUint32(40, len * numCh * 2, true)
  let offset = 44
  for (let i = 0; i < len; i++) {
    for (let ch = 0; ch < numCh; ch++) {
      const s = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]))
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true); offset += 2
    }
  }
  return ab
}

export default function VideoToMp3Client() {
  const [file, setFile] = useState<File | null>(null)
  const [quality, setQuality] = useState(192000)
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [resultUrl, setResultUrl] = useState('')
  const [error, setError] = useState('')
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const loadFile = (f: File) => {
    setFile(f); setResultUrl(''); setError(''); setProgress(0)
  }

  const convert = async () => {
    if (!file) return
    setProcessing(true); setProgress(10); setError('')
    try {
      const arrayBuffer = await file.arrayBuffer()
      setProgress(30)
      const ctx = new AudioContext()
      const decoded = await ctx.decodeAudioData(arrayBuffer)
      setProgress(70)
      const wav = audioBufferToWav(decoded)
      const blob = new Blob([wav], { type: 'audio/wav' })
      setResultUrl(URL.createObjectURL(blob))
      setProgress(100)
    } catch {
      setError('Could not extract audio. Please try an MP4 or WebM file.')
    } finally {
      setProcessing(false)
    }
  }

  const download = () => {
    const a = document.createElement('a')
    a.href = resultUrl
    a.download = `audio-${file?.name?.replace(/\.[^.]+$/, '') || 'extracted'}.wav`
    a.click()
  }

  return (
    <div className="my-6 space-y-5">
      {!file ? (
        <div onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.type.startsWith('video/')) loadFile(f) }}
          onDragOver={e => e.preventDefault()}
          onClick={() => document.getElementById('v2mp3-input')?.click()}
          className="border-2 border-dashed border-gray-300 hover:border-purple-400 rounded-2xl p-12 text-center cursor-pointer transition-colors">
          <div className="text-5xl mb-3">🎥</div>
          <p className="font-semibold text-gray-700">Drop your video here or click to browse</p>
          <p className="text-sm text-gray-500 mt-1">MP4, WebM, MOV, AVI • Up to 500MB • 100% private</p>
          <input id="v2mp3-input" type="file" accept="video/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) loadFile(f) }} />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-purple-50 border border-purple-200 rounded-xl px-4 py-3">
            <div>
              <p className="font-semibold text-gray-800 text-sm">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button onClick={() => { setFile(null); setResultUrl('') }} className="text-xs text-red-500 hover:text-red-700">Remove</button>
          </div>

          {/* Quality selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Audio Quality</label>
            <div className="grid grid-cols-2 gap-2">
              {QUALITY_OPTIONS.map(opt => (
                <button key={opt.value} onClick={() => setQuality(opt.value)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all text-left ${quality === opt.value ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-gray-700 border-gray-300 hover:border-purple-400'}`}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Progress */}
          {processing && (
            <div className="space-y-1">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Extracting audio...</span><span>{progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-2 bg-purple-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          {error && <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}

          {!processing && !resultUrl && (
            <button onClick={convert} className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold transition-colors">
              🎵 Convert to MP3
            </button>
          )}

          {resultUrl && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-green-700">✅ Audio extracted successfully!</p>
              <audio src={resultUrl} controls className="w-full" />
              <button onClick={download} className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold transition-colors">
                ⬇️ Download Audio (WAV)
              </button>
              <p className="text-xs text-gray-400">Saved as WAV (universal format). Use Audacity or online tools to convert to MP3 if needed.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
