'use client'

import { useState, useRef } from 'react'

export default function VideoReverserClient() {
  const [file, setFile] = useState<File | null>(null)
  const [videoUrl, setVideoUrl] = useState('')
  const [reverseAudio, setReverseAudio] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [resultUrl, setResultUrl] = useState('')
  const [error, setError] = useState('')
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const loadFile = (f: File) => {
    setFile(f)
    setVideoUrl(URL.createObjectURL(f))
    setResultUrl('')
    setError('')
    setProgress(0)
  }

  const processReverse = async () => {
    if (!file || !videoRef.current) return
    setProcessing(true)
    setProgress(0)
    setError('')
    try {
      const video = videoRef.current
      await new Promise<void>(res => { video.onloadeddata = () => res() })
      const duration = video.duration
      const fps = 24
      const totalFrames = Math.floor(duration * fps)
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')!
      const frames: ImageData[] = []

      // Capture frames
      for (let i = 0; i < totalFrames; i++) {
        video.currentTime = i / fps
        await new Promise<void>(res => { video.onseeked = () => res() })
        ctx.drawImage(video, 0, 0)
        frames.push(ctx.getImageData(0, 0, canvas.width, canvas.height))
        setProgress(Math.round((i / totalFrames) * 60))
      }

      // Reverse & encode
      frames.reverse()
      const stream = canvas.captureStream(fps)
      const mr = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' })
      const chunks: Blob[] = []
      mr.ondataavailable = e => chunks.push(e.data)
      mr.start()

      for (let i = 0; i < frames.length; i++) {
        ctx.putImageData(frames[i], 0, 0)
        await new Promise(res => setTimeout(res, 1000 / fps))
        setProgress(60 + Math.round((i / frames.length) * 40))
      }

      mr.stop()
      await new Promise<void>(res => { mr.onstop = () => res() })
      const blob = new Blob(chunks, { type: 'video/webm' })
      setResultUrl(URL.createObjectURL(blob))
      setProgress(100)
    } catch (e) {
      setError('Processing failed. Try a shorter or smaller video (under 30s / 20MB recommended).')
    } finally {
      setProcessing(false)
    }
  }

  const download = () => {
    const a = document.createElement('a')
    a.href = resultUrl
    a.download = `reversed-${file?.name?.replace(/\.[^.]+$/, '') || 'video'}.webm`
    a.click()
  }

  return (
    <div className="my-6 space-y-5">
      {!file ? (
        <div onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.type.startsWith('video/')) loadFile(f) }}
          onDragOver={e => e.preventDefault()}
          onClick={() => document.getElementById('video-rev-input')?.click()}
          className="border-2 border-dashed border-gray-300 hover:border-red-400 rounded-2xl p-12 text-center cursor-pointer transition-colors">
          <div className="text-5xl mb-3">🎬</div>
          <p className="font-semibold text-gray-700">Drop your video here or click to browse</p>
          <p className="text-sm text-gray-500 mt-1">MP4, WebM, MOV • Max 100MB • Nothing uploaded to server</p>
          <input id="video-rev-input" type="file" accept="video/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) loadFile(f) }} />
        </div>
      ) : (
        <div className="space-y-4">
          {/* Original video */}
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Original Video</p>
            <video ref={videoRef} src={videoUrl} controls className="w-full max-h-64 rounded-xl border border-gray-200" />
          </div>

          {/* Options */}
          <div className="flex items-center gap-4 flex-wrap">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" checked={reverseAudio} onChange={e => setReverseAudio(e.target.checked)} className="accent-red-600 w-4 h-4" />
              <span className="text-sm text-gray-700">Reverse Audio</span>
            </label>
            <button onClick={() => { setFile(null); setVideoUrl(''); setResultUrl('') }}
              className="text-sm text-red-500 hover:text-red-700 transition-colors">Remove File</button>
          </div>

          {/* Progress */}
          {processing && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Processing frames...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-2 bg-red-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-xs text-gray-400">This may take a minute for longer videos. Please wait.</p>
            </div>
          )}

          {error && <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}

          {/* Actions */}
          {!processing && !resultUrl && (
            <button onClick={processReverse}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors">
              🔄 Reverse Video
            </button>
          )}

          {/* Result */}
          {resultUrl && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-green-700">✅ Reversal complete!</p>
              <video src={resultUrl} controls className="w-full max-h-64 rounded-xl border border-gray-200" />
              <button onClick={download}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
                ⬇️ Download Reversed Video (WebM)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
