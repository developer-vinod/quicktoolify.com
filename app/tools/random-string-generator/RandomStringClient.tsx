'use client'

import { useState } from 'react'

const CHARSETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?',
}

const AMBIGUOUS = /[0O1lI]/g

function generateString(length: number, charset: string, noAmbiguous: boolean): string {
  let chars = charset
  if (noAmbiguous) chars = chars.replace(AMBIGUOUS, '')
  if (!chars) return ''
  const arr = new Uint32Array(length)
  window.crypto.getRandomValues(arr)
  return Array.from(arr).map(n => chars[n % chars.length]).join('')
}

const PRESETS = [
  { label: 'Strong Password', length: 20, opts: { uppercase: true, lowercase: true, numbers: true, symbols: true }, noAmbiguous: true },
  { label: 'API Key (hex)', length: 32, opts: { uppercase: false, lowercase: false, numbers: true, symbols: false }, extraChars: 'abcdef', noAmbiguous: false },
  { label: 'UUID-like', length: 32, opts: { uppercase: false, lowercase: true, numbers: true, symbols: false }, noAmbiguous: false },
  { label: 'PIN (6 digits)', length: 6, opts: { uppercase: false, lowercase: false, numbers: true, symbols: false }, noAmbiguous: false },
]

export default function RandomStringClient() {
  const [length, setLength] = useState(16)
  const [qty, setQty] = useState(5)
  const [opts, setOpts] = useState({ uppercase: true, lowercase: true, numbers: true, symbols: false })
  const [noAmbiguous, setNoAmbiguous] = useState(false)
  const [results, setResults] = useState<string[]>([])
  const [copied, setCopied] = useState<string | null>(null)

  const build = () => {
    const charset = [
      opts.uppercase ? CHARSETS.uppercase : '',
      opts.lowercase ? CHARSETS.lowercase : '',
      opts.numbers ? CHARSETS.numbers : '',
      opts.symbols ? CHARSETS.symbols : '',
    ].join('')
    if (!charset) return
    return Array.from({ length: qty }, () => generateString(length, charset, noAmbiguous))
  }

  const generate = () => {
    const r = build()
    if (r) setResults(r)
  }

  const applyPreset = (p: typeof PRESETS[0]) => {
    setLength(p.length)
    setOpts(p.opts as typeof opts)
    setNoAmbiguous(p.noAmbiguous)
    const charset = [
      p.opts.uppercase ? CHARSETS.uppercase : '',
      p.opts.lowercase ? CHARSETS.lowercase : '',
      p.opts.numbers ? CHARSETS.numbers : '',
      p.opts.symbols ? CHARSETS.symbols : '',
      (p as { extraChars?: string }).extraChars || '',
    ].join('')
    if (charset) setResults(Array.from({ length: qty }, () => generateString(p.length, charset, p.noAmbiguous)))
  }

  const copy = (val: string, key: string) => {
    navigator.clipboard.writeText(val)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  const copyAll = () => {
    copy(results.join('\n'), 'all')
  }

  const strength = (() => {
    const score = [opts.uppercase, opts.lowercase, opts.numbers, opts.symbols].filter(Boolean).length
    if (score === 4 && length >= 16) return { label: 'Very Strong', color: 'text-green-600' }
    if (score >= 3 && length >= 12) return { label: 'Strong', color: 'text-green-500' }
    if (score >= 2 && length >= 8) return { label: 'Medium', color: 'text-yellow-600' }
    return { label: 'Weak', color: 'text-red-500' }
  })()

  return (
    <div className="my-6 space-y-5">
      {/* Presets */}
      <div>
        <p className="text-sm font-medium text-gray-600 mb-2">Quick Presets</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map(p => (
            <button key={p.label} onClick={() => applyPreset(p)}
              className="text-sm bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 px-4 py-1.5 rounded-lg transition-colors">
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Config */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Length: {length}</label>
            <input type="range" min={4} max={256} value={length} onChange={e => setLength(Number(e.target.value))} className="w-full accent-sky-600" />
            <div className="flex justify-between text-xs text-gray-400"><span>4</span><span>256</span></div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Quantity: {qty}</label>
            <input type="range" min={1} max={100} value={qty} onChange={e => setQty(Number(e.target.value))} className="w-full accent-sky-600" />
            <div className="flex justify-between text-xs text-gray-400"><span>1</span><span>100</span></div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          {(Object.keys(opts) as (keyof typeof opts)[]).map(k => (
            <label key={k} className="flex items-center gap-2 cursor-pointer select-none">
              <input type="checkbox" checked={opts[k]} onChange={e => setOpts(o => ({ ...o, [k]: e.target.checked }))} className="accent-sky-600 w-4 h-4" />
              <span className="text-sm text-gray-700 capitalize">{k}</span>
            </label>
          ))}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input type="checkbox" checked={noAmbiguous} onChange={e => setNoAmbiguous(e.target.checked)} className="accent-sky-600 w-4 h-4" />
            <span className="text-sm text-gray-700">No ambiguous (0,O,1,l)</span>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <span className={`text-sm font-semibold ${strength.color}`}>Strength: {strength.label}</span>
          <button onClick={generate}
            className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-2.5 rounded-xl font-semibold transition-colors">
            Generate
          </button>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-700">{results.length} string{results.length > 1 ? 's' : ''} generated</p>
            <button onClick={copyAll} className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg transition-colors">
              {copied === 'all' ? '✓ Copied All' : 'Copy All'}
            </button>
          </div>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {results.map((r, i) => (
              <div key={i} className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3 gap-3">
                <code className="font-mono text-sm text-gray-800 flex-1 break-all">{r}</code>
                <button onClick={() => copy(r, String(i))}
                  className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-lg shrink-0 transition-colors">
                  {copied === String(i) ? '✓' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
