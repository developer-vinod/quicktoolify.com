'use client'

import { useState, useRef, useCallback, useEffect } from 'react'

function formatTime(s: number) {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  const ms = Math.floor((s % 1) * 10)
  return `${m}:${sec.toString().padStart(2, '0')}.${ms}`
}

export default function Mp3CutterClient() {
  const [file, setFile] = useState<File | null>(null)
  const [duration, setDuration] = useState(0)
  const [start, setStart] = useState(0)
  const [end, setEnd] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [fadeIn, setFadeIn] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [audioUrl, setAudioUrl] = useState('')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rafRef = useRef<number>(0)

  const loadFile = useCallback((f: File) => {
    setFile(f)
    const url = URL.createObjectURL(f)
    setAudioUrl(url)
    const audio = new Audio(url)
    audio.onloadedmetadata = () => {
      setDuration(audio.duration)
      setStart(0)
      setEnd(audio.duration)
    }
    audioRef.current = audio
  }, [])

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const f = e.dataTransfer.files[0]
    if (f && f.type.startsWith('audio/')) loadFile(f)
  }

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (f) loadFile(f)
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      cancelAnimationFrame(rafRef.current)
      setPlaying(false)
    } else {
      audio.currentTime = start
      audio.play()
      setPlaying(true)
      const tick = () => {
        if (!audio.paused) {
          setCurrentTime(audio.currentTime)
          if (audio.currentTime >= end) { audio.pause(); setPlaying(false); return }
          rafRef.current = requestAnimationFrame(tick)
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }
  }

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const downloadCut = async () => {
    if (!file || !audioUrl) return
    setProcessing(true)
    try {
      const ctx = new AudioContext()
      const arrayBuf = await file.arrayBuffer()
      const audioBuf = await ctx.decodeAudioData(arrayBuf)
      const startSample = Math.floor(start * audioBuf.sampleRate)
      const endSample = Math.floor(end * audioBuf.sampleRate)
      const length = endSample - startSample
      const outBuf = ctx.createBuffer(audioBuf.numberOfChannels, length, audioBuf.sampleRate)
      for (let ch = 0; ch < audioBuf.numberOfChannels; ch++) {
        const inData = audioBuf.getChannelData(ch)
        const outData = outBuf.getChannelData(ch)
        for (let i = 0; i < length; i++) {
          let sample = inData[startSample + i]
          if (fadeIn && i < audioBuf.sampleRate * 0.5) sample *= i / (audioBuf.sampleRate * 0.5)
          if (fadeOut && i > length - audioBuf.sampleRate * 0.5) sample *= (length - i) / (audioBuf.sampleRate * 0.5)
          outData[i] = sample
        }
      }
      // Encode to WAV
      const wav = audioBufferToWav(outBuf)
      const blob = new Blob([wav], { type: 'audio/wav' })
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = `trimmed-${file.name.replace(/\.[^.]+$/, '')}.wav`
      a.click()
    } catch {
      alert('Processing failed. Please try a different file.')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="my-6 space-y-5">
      {!file ? (
        <div onDrop={onDrop} onDragOver={e => e.preventDefault()}
          className="border-2 border-dashed border-gray-300 hover:border-pink-400 rounded-2xl p-12 text-center cursor-pointer transition-colors"
          onClick={() => document.getElementById('mp3-input')?.click()}>
          <div className="text-5xl mb-3">🎵</div>
          <p className="font-semibold text-gray-700">Drop your MP3 here or click to browse</p>
          <p className="text-sm text-gray-500 mt-1">MP3, WAV, OGG supported • Max 50MB • 100% private</p>
          <input id="mp3-input" type="file" accept="audio/*" className="hidden" onChange={onFileChange} />
        </div>
      ) : (
        <div className="space-y-5">
          {/* File info */}
          <div className="flex items-center justify-between bg-pink-50 border border-pink-200 rounded-xl px-4 py-3">
            <div>
              <p className="font-semibold text-gray-800 text-sm">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB • Duration: {formatTime(duration)}</p>
            </div>
            <button onClick={() => { setFile(null); setAudioUrl(''); setPlaying(false) }}
              className="text-xs text-red-500 hover:text-red-700">Remove</button>
          </div>

          {/* Waveform placeholder + timeline */}
          <div className="bg-gray-900 rounded-xl p-4 space-y-3">
            <div className="h-16 bg-gradient-to-r from-pink-900/40 via-pink-600/40 to-pink-900/40 rounded-lg flex items-center justify-center">
              <span className="text-pink-300 text-sm font-medium">🎵 Audio Waveform</span>
            </div>
            {/* Progress */}
            <div className="relative h-2 bg-gray-700 rounded-full">
              <div className="absolute top-0 left-0 h-2 bg-pink-500 rounded-full transition-all"
                style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }} />
              <div className="absolute top-0 h-2 bg-pink-300/30 rounded-full"
                style={{ left: `${(start / duration) * 100}%`, width: `${((end - start) / duration) * 100}%` }} />
            </div>
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Range controls */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Start: {formatTime(start)}</label>
              <input type="range" min={0} max={duration} step={0.1} value={start}
                onChange={e => { const v = Number(e.target.value); if (v < end) setStart(v) }}
                className="w-full accent-pink-600" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">End: {formatTime(end)}</label>
              <input type="range" min={0} max={duration} step={0.1} value={end}
                onChange={e => { const v = Number(e.target.value); if (v > start) setEnd(v) }}
                className="w-full accent-pink-600" />
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-xl px-4 py-2">
            <span>✂️ Clip duration:</span>
            <span className="font-semibold text-pink-700">{formatTime(end - start)}</span>
          </div>

          {/* Fade options */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" checked={fadeIn} onChange={e => setFadeIn(e.target.checked)} className="accent-pink-600 w-4 h-4" />
              <span className="text-sm text-gray-700">Fade In (0.5s)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" checked={fadeOut} onChange={e => setFadeOut(e.target.checked)} className="accent-pink-600 w-4 h-4" />
              <span className="text-sm text-gray-700">Fade Out (0.5s)</span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 flex-wrap">
            <button onClick={togglePlay}
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-5 py-3 rounded-xl font-medium transition-colors">
              {playing ? '⏹ Stop' : '▶️ Preview Clip'}
            </button>
            <button onClick={downloadCut} disabled={processing}
              className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 disabled:opacity-60 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
              {processing ? 'Processing...' : '⬇️ Download Cut'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// Simple WAV encoder
function audioBufferToWav(buffer: AudioBuffer): ArrayBuffer {
  const numCh = buffer.numberOfChannels
  const sr = buffer.sampleRate
  const len = buffer.length
  const ab = new ArrayBuffer(44 + len * numCh * 2)
  const view = new DataView(ab)
  const writeStr = (o: number, s: string) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)) }
  writeStr(0, 'RIFF'); view.setUint32(4, 36 + len * numCh * 2, true); writeStr(8, 'WAVE')
  writeStr(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true)
  view.setUint16(22, numCh, true); view.setUint32(24, sr, true); view.setUint32(28, sr * numCh * 2, true)
  view.setUint16(32, numCh * 2, true); view.setUint16(34, 16, true); writeStr(36, 'data')
  view.setUint32(40, len * numCh * 2, true)
  let offset = 44
  for (let i = 0; i < len; i++) {
    for (let ch = 0; ch < numCh; ch++) {
      const s = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]))
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true); offset += 2
    }
  }
  return ab
}
