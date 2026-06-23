'use client'

import { useState, useRef } from 'react'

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

function formatTime(s: number) {
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}

export default function VideoToMp3AdvancedClient() {
  const [file, setFile] = useState<File | null>(null)
  const [duration, setDuration] = useState(0)
  const [start, setStart] = useState(0)
  const [end, setEnd] = useState(0)
  const [mono, setMono] = useState(false)
  const [normalize, setNormalize] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [resultUrl, setResultUrl] = useState('')
  const [error, setError] = useState('')
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const loadFile = (f: File) => {
    setFile(f); setResultUrl(''); setError(''); setProgress(0)
    const url = URL.createObjectURL(f)
    const vid = document.createElement('video')
    vid.src = url
    vid.onloadedmetadata = () => { setDuration(vid.duration); setEnd(vid.duration) }
    if (videoRef.current) videoRef.current.src = url
  }

  const convert = async () => {
    if (!file) return
    setProcessing(true); setProgress(15); setError('')
    try {
      const arrayBuf = await file.arrayBuffer()
      setProgress(35)
      const ctx = new AudioContext()
      const decoded = await ctx.decodeAudioData(arrayBuf)
      setProgress(60)

      const sr = decoded.sampleRate
      const startSample = Math.floor(start * sr)
      const endSample = Math.floor((end || decoded.duration) * sr)
      const trimLen = endSample - startSample
      const outCh = mono ? 1 : decoded.numberOfChannels
      const outBuf = ctx.createBuffer(outCh, trimLen, sr)

      for (let ch = 0; ch < outCh; ch++) {
        const inCh = mono ? 0 : ch
        const inData = decoded.getChannelData(Math.min(inCh, decoded.numberOfChannels - 1))
        const outData = outBuf.getChannelData(ch)
        let maxAmp = 1
        if (normalize) {
          for (let i = startSample; i < endSample; i++) maxAmp = Math.max(maxAmp, Math.abs(inData[i]))
        }
        for (let i = 0; i < trimLen; i++) {
          outData[i] = (inData[startSample + i] || 0) / (normalize ? maxAmp : 1)
        }
      }

      setProgress(85)
      const wav = audioBufferToWav(outBuf)
      const blob = new Blob([wav], { type: 'audio/wav' })
      setResultUrl(URL.createObjectURL(blob))
      setProgress(100)
    } catch {
      setError('Could not extract audio. Please try a different video format.')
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
          onClick={() => document.getElementById('v2mp3adv-input')?.click()}
          className="border-2 border-dashed border-gray-300 hover:border-blue-400 rounded-2xl p-12 text-center cursor-pointer transition-colors">
          <div className="text-5xl mb-3">🎬</div>
          <p className="font-semibold text-gray-700">Drop your video here or click to browse</p>
          <p className="text-sm text-gray-500 mt-1">MP4, WebM, MOV, AVI • Up to 500MB • 100% private</p>
          <input id="v2mp3adv-input" type="file" accept="video/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) loadFile(f) }} />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
            <div>
              <p className="font-semibold text-gray-800 text-sm">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB • Duration: {formatTime(duration)}</p>
            </div>
            <button onClick={() => { setFile(null); setResultUrl('') }} className="text-xs text-red-500 hover:text-red-700">Remove</button>
          </div>

          {/* Trim controls */}
          {duration > 0 && (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
              <p className="text-sm font-semibold text-gray-700">Trim Audio (optional)</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 font-medium block mb-1">Start: {formatTime(start)}</label>
                  <input type="range" min={0} max={duration} step={0.5} value={start}
                    onChange={e => { const v = Number(e.target.value); if (v < end) setStart(v) }}
                    className="w-full accent-blue-600" />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium block mb-1">End: {formatTime(end)}</label>
                  <input type="range" min={0} max={duration} step={0.5} value={end}
                    onChange={e => { const v = Number(e.target.value); if (v > start) setEnd(v) }}
                    className="w-full accent-blue-600" />
                </div>
              </div>
              <p className="text-xs text-gray-500">Clip duration: <span className="font-semibold text-blue-700">{formatTime(end - start)}</span></p>
            </div>
          )}

          {/* Options */}
          <div className="flex flex-wrap gap-5">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" checked={mono} onChange={e => setMono(e.target.checked)} className="accent-blue-600 w-4 h-4" />
              <span className="text-sm text-gray-700">Mono output (speech/podcast)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" checked={normalize} onChange={e => setNormalize(e.target.checked)} className="accent-blue-600 w-4 h-4" />
              <span className="text-sm text-gray-700">Normalize volume</span>
            </label>
          </div>

          {/* Progress */}
          {processing && (
            <div className="space-y-1">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Extracting audio...</span><span>{progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-2 bg-blue-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          {error && <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}

          {!processing && !resultUrl && (
            <button onClick={convert} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-colors">
              🎵 Extract Audio
            </button>
          )}

          {resultUrl && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-green-700">✅ Audio extracted!</p>
              <audio src={resultUrl} controls className="w-full" />
              <button onClick={download} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-colors">
                ⬇️ Download Audio (WAV)
              </button>
              <button onClick={() => { setResultUrl(''); setProgress(0) }}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl font-medium transition-colors">
                Convert Again
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
