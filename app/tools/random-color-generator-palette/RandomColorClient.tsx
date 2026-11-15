'use client'

import { useState, useEffect, useCallback } from 'react'

function randHex() {
  return '#' + Array.from({ length: 6 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
}

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return { r, g, b, str: `rgb(${r}, ${g}, ${b})` }
}

function hexToHsl(hex: string) {
  let { r, g, b } = hexToRgb(hex)
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`
}

function isLight(hex: string) {
  const { r, g, b } = hexToRgb(hex)
  return (r * 299 + g * 587 + b * 114) / 1000 > 128
}

export default function RandomColorClient() {
  const [count, setCount] = useState(5)
  const [colors, setColors] = useState<string[]>([])
  const [locked, setLocked] = useState<boolean[]>([])
  const [copied, setCopied] = useState<string | null>(null)

  const generate = useCallback(() => {
    setColors(prev => {
      const next = Array.from({ length: count }, (_, i) =>
        prev[i] && locked[i] ? prev[i] : randHex()
      )
      return next
    })
  }, [count, locked])

  useEffect(() => {
    const initial = Array.from({ length: count }, () => randHex())
    setColors(initial)
    setLocked(Array(count).fill(false))
  }, [count])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.code === 'Space' && e.target === document.body) { e.preventDefault(); generate() } }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [generate])

  const toggleLock = (i: number) => setLocked(prev => { const n = [...prev]; n[i] = !n[i]; return n })

  const copy = (val: string) => {
    navigator.clipboard.writeText(val)
    setCopied(val)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <div className="my-6 space-y-5">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700">Colors: {count}</label>
          <input type="range" min={3} max={8} value={count} onChange={e => setCount(Number(e.target.value))} className="w-28 accent-orange-500" />
        </div>
        <button onClick={generate}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-semibold transition-colors">
          🎨 Generate Palette
        </button>
        <span className="text-xs text-gray-400 hidden sm:block">or press <kbd className="bg-gray-100 border border-gray-300 rounded px-1.5 py-0.5 font-mono">Space</kbd></span>
      </div>

      {/* Palette */}
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-3" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
        {colors.map((hex, i) => {
          const light = isLight(hex)
          const textColor = light ? 'text-gray-800' : 'text-white'
          const rgb = hexToRgb(hex).str
          const hsl = hexToHsl(hex)
          return (
            <div key={i} className="rounded-2xl overflow-hidden shadow-sm border border-white/20 flex flex-col" style={{ minHeight: 200 }}>
              {/* Color swatch */}
              <div className="flex-1 flex flex-col items-center justify-center p-3 gap-1" style={{ backgroundColor: hex }}>
                <button onClick={() => toggleLock(i)}
                  className={`text-lg transition-transform hover:scale-110 ${locked[i] ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                  aria-label={locked[i] ? 'Unlock this color' : 'Lock this color'}
                  aria-pressed={locked[i]}>
                  <span aria-hidden="true">{locked[i] ? '🔒' : '🔓'}</span>
                </button>
              </div>
              {/* Values */}
              <div className="bg-white border-t border-gray-100 p-3 space-y-1.5">
                {[{ label: 'HEX', val: hex }, { label: 'RGB', val: rgb }, { label: 'HSL', val: hsl }].map(({ label, val }) => (
                  <button key={label} onClick={() => copy(val)}
                    className="w-full text-left hover:bg-gray-50 rounded-lg px-2 py-1 transition-colors group">
                    <span className="text-xs text-gray-400 font-medium">{label}</span>
                    <p className={`font-mono text-xs text-gray-700 truncate ${copied === val ? 'text-green-600' : ''}`}>
                      {copied === val ? '✓ Copied!' : val}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-xs text-gray-400 text-center">Click any color value to copy • 🔒 Lock to keep a color on next generate</p>
    </div>
  )
}
