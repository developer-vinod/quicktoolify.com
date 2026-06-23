'use client'

import { useState, useEffect, useRef } from 'react'

export default function QrCodeClient() {
  const [text, setText] = useState('https://www.quicktoolify.com')
  const [fg, setFg] = useState('#000000')
  const [bg, setBg] = useState('#ffffff')
  const [size, setSize] = useState(256)
  const [qrUrl, setQrUrl] = useState('')
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const generateUrl = (t: string, f: string, b: string, s: number) => {
    if (!t.trim()) return ''
    const fgHex = f.replace('#', '')
    const bgHex = b.replace('#', '')
    return `https://api.qrserver.com/v1/create-qr-code/?size=${s}x${s}&data=${encodeURIComponent(t)}&color=${fgHex}&bgcolor=${bgHex}&qzone=1&format=png`
  }

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      setQrUrl(generateUrl(text, fg, bg, size))
    }, 300)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [text, fg, bg, size])

  const download = async () => {
    if (!qrUrl) return
    const res = await fetch(qrUrl)
    const blob = await res.blob()
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'qrcode-quicktoolify.png'
    a.click()
  }

  return (
    <div className="my-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Controls */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content to encode</label>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            rows={4}
            placeholder="Enter URL, text, email, phone..."
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">QR Color</label>
            <div className="flex items-center gap-2 border border-gray-300 rounded-xl px-3 py-2">
              <input type="color" value={fg} onChange={e => setFg(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0" />
              <span className="font-mono text-sm text-gray-600">{fg}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Background</label>
            <div className="flex items-center gap-2 border border-gray-300 rounded-xl px-3 py-2">
              <input type="color" value={bg} onChange={e => setBg(e.target.value)} className="w-8 h-8 rounded cursor-pointer border-0" />
              <span className="font-mono text-sm text-gray-600">{bg}</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Size: {size}×{size}px</label>
          <input type="range" min={128} max={1024} step={128} value={size} onChange={e => setSize(Number(e.target.value))}
            className="w-full accent-green-600" />
          <div className="flex justify-between text-xs text-gray-400 mt-0.5">
            <span>128px</span><span>512px</span><span>1024px</span>
          </div>
        </div>

        {/* Quick presets */}
        <div>
          <p className="text-xs font-medium text-gray-500 mb-2">Quick presets</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'URL', val: 'https://' },
              { label: 'Email', val: 'mailto:you@example.com' },
              { label: 'Phone', val: 'tel:+1234567890' },
              { label: 'SMS', val: 'sms:+1234567890?body=Hello' },
              { label: 'WiFi', val: 'WIFI:S:MyNetwork;T:WPA;P:password;;' },
            ].map(p => (
              <button key={p.label} onClick={() => setText(p.val)}
                className="text-xs bg-gray-100 hover:bg-green-100 hover:text-green-700 text-gray-600 px-3 py-1.5 rounded-lg border border-gray-200 transition-colors">
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Preview & Download */}
      <div className="flex flex-col items-center justify-center bg-gray-50 rounded-2xl p-6 border border-gray-200">
        {qrUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qrUrl} alt="Generated QR Code" width={size > 512 ? 256 : size} height={size > 512 ? 256 : size}
              className="rounded-lg border border-gray-200 shadow-sm" />
            <p className="text-xs text-gray-400 mt-3">{size}×{size}px • PNG</p>
            <button onClick={download}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
              ⬇️ Download PNG
            </button>
          </>
        ) : (
          <div className="text-center text-gray-400">
            <p className="text-4xl mb-2">⬛</p>
            <p className="text-sm">Enter content to generate QR code</p>
          </div>
        )}
      </div>
    </div>
  )
}
