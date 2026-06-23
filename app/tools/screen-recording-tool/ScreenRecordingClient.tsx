'use client'

import { useState, useRef, useEffect } from 'react'

export default function ScreenRecordingClient() {
  const [recording, setRecording] = useState(false)
  const [videoUrl, setVideoUrl] = useState('')
  const [duration, setDuration] = useState(0)
  const [micAudio, setMicAudio] = useState(false)
  const [sysAudio, setSysAudio] = useState(true)
  const [supported, setSupported] = useState(true)
  const mediaRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined' && !navigator.mediaDevices?.getDisplayMedia) {
      setSupported(false)
    }
  }, [])

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const startRecording = async () => {
    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: sysAudio,
      })
      let stream = displayStream
      if (micAudio) {
        const micStream = await navigator.mediaDevices.getUserMedia({ audio: true })
        const ctx = new AudioContext()
        const dest = ctx.createMediaStreamDestination()
        ctx.createMediaStreamSource(displayStream).connect(dest)
        ctx.createMediaStreamSource(micStream).connect(dest)
        const combined = new MediaStream([...displayStream.getVideoTracks(), ...dest.stream.getAudioTracks()])
        stream = combined
      }
      chunksRef.current = []
      const mr = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' })
      mr.ondataavailable = e => { if (e.data.size > 0) chunksRef.current.push(e.data) }
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' })
        setVideoUrl(URL.createObjectURL(blob))
        stream.getTracks().forEach(t => t.stop())
        if (timerRef.current) clearInterval(timerRef.current)
      }
      mr.start(1000)
      mediaRef.current = mr
      setRecording(true)
      setVideoUrl('')
      setDuration(0)
      timerRef.current = setInterval(() => setDuration(d => d + 1), 1000)
      // Auto-stop when user stops sharing via browser UI
      displayStream.getVideoTracks()[0].onended = () => stopRecording()
    } catch (e: unknown) {
      if (e instanceof Error && e.name !== 'AbortError' && e.name !== 'NotAllowedError') {
        alert('Could not start recording. Please ensure you grant screen capture permission.')
      }
    }
  }

  const stopRecording = () => {
    mediaRef.current?.stop()
    setRecording(false)
    if (timerRef.current) clearInterval(timerRef.current)
  }

  const download = () => {
    const a = document.createElement('a')
    a.href = videoUrl
    a.download = `screen-recording-${Date.now()}.webm`
    a.click()
  }

  if (!supported) {
    return (
      <div className="my-6 bg-yellow-50 border border-yellow-200 rounded-xl p-5 text-center">
        <p className="text-yellow-700 font-medium">Screen recording is not supported in this browser.</p>
        <p className="text-sm text-yellow-600 mt-1">Please use Chrome, Edge, or Opera for best results.</p>
      </div>
    )
  }

  return (
    <div className="my-6 space-y-5">
      {/* Options */}
      <div className="flex flex-wrap gap-4 bg-gray-50 border border-gray-200 rounded-xl p-4">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input type="checkbox" checked={sysAudio} onChange={e => setSysAudio(e.target.checked)} disabled={recording} className="accent-red-600 w-4 h-4" />
          <span className="text-sm text-gray-700">System / Tab Audio</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input type="checkbox" checked={micAudio} onChange={e => setMicAudio(e.target.checked)} disabled={recording} className="accent-red-600 w-4 h-4" />
          <span className="text-sm text-gray-700">Microphone Audio</span>
        </label>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 flex-wrap">
        {!recording ? (
          <button onClick={startRecording}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors">
            <span className="w-3 h-3 rounded-full bg-white inline-block" />
            Start Recording
          </button>
        ) : (
          <button onClick={stopRecording}
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors">
            <span className="w-3 h-3 rounded-sm bg-white inline-block" />
            Stop Recording
          </button>
        )}
        {recording && (
          <div className="flex items-center gap-2 text-red-600 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
            REC {formatTime(duration)}
          </div>
        )}
      </div>

      {/* Preview & download */}
      {videoUrl && (
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-700">Recording complete ({formatTime(duration)})</p>
          <video src={videoUrl} controls className="w-full rounded-xl border border-gray-200 shadow-sm max-h-80" />
          <button onClick={download}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
            ⬇️ Download Recording (WebM)
          </button>
          <p className="text-xs text-gray-400">WebM format — plays in all modern browsers and VLC. Use CloudConvert or HandBrake to convert to MP4 if needed.</p>
        </div>
      )}

      {!recording && !videoUrl && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
          <p className="font-medium mb-1">How it works:</p>
          <ol className="list-decimal list-inside space-y-1 text-blue-600">
            <li>Click Start Recording</li>
            <li>Choose what to share: Entire Screen, Window, or Tab</li>
            <li>Click Share in the browser dialog</li>
            <li>Click Stop Recording when done — video downloads automatically</li>
          </ol>
        </div>
      )}
    </div>
  )
}
