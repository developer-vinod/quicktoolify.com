'use client'

import { useState, useEffect } from 'react'

export default function EpochConverterClient() {
  const [mode, setMode] = useState<'epochToDate' | 'dateToEpoch'>('epochToDate')
  const [input, setInput] = useState('')
  const [result, setResult] = useState<{ utc: string; local: string; ms: string; seconds: string } | null>(null)
  const [error, setError] = useState('')
  const [currentEpoch, setCurrentEpoch] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setCurrentEpoch(Math.floor(Date.now() / 1000)), 1000)
    return () => clearInterval(t)
  }, [])

  const convert = () => {
    setError('')
    setResult(null)
    if (!input.trim()) { setError('Please enter a value.'); return }

    if (mode === 'epochToDate') {
      const num = Number(input.trim())
      if (isNaN(num)) { setError('Invalid timestamp. Please enter a number.'); return }
      const ms = input.trim().length >= 13 ? num : num * 1000
      const date = new Date(ms)
      if (isNaN(date.getTime())) { setError('Invalid timestamp value.'); return }
      setResult({
        utc: date.toUTCString(),
        local: date.toLocaleString(),
        ms: ms.toString(),
        seconds: Math.floor(ms / 1000).toString(),
      })
    } else {
      const date = new Date(input.trim())
      if (isNaN(date.getTime())) { setError('Invalid date. Try formats like "2024-01-15 14:30:00" or "Jan 15 2024".'); return }
      const ms = date.getTime()
      const sec = Math.floor(ms / 1000)
      setResult({ utc: date.toUTCString(), local: date.toLocaleString(), ms: ms.toString(), seconds: sec.toString() })
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const useCurrentTime = () => {
    if (mode === 'epochToDate') {
      setInput(currentEpoch.toString())
    } else {
      setInput(new Date().toISOString().slice(0, 19).replace('T', ' '))
    }
    setResult(null)
  }

  return (
    <div className="my-6 space-y-5">
      {/* Live epoch display */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs text-indigo-500 font-medium uppercase tracking-wide">Current Unix Timestamp</p>
          <p className="text-2xl font-mono font-bold text-indigo-700">{currentEpoch.toLocaleString()}</p>
        </div>
        <button onClick={useCurrentTime} className="text-sm bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-4 py-2 rounded-lg font-medium transition-colors">
          Use Current Time
        </button>
      </div>

      {/* Mode toggle */}
      <div className="flex gap-2 bg-gray-100 p-1 rounded-xl w-fit">
        {(['epochToDate', 'dateToEpoch'] as const).map(m => (
          <button key={m} onClick={() => { setMode(m); setResult(null); setError(''); setInput('') }}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${mode === m ? 'bg-white shadow text-indigo-700 font-semibold' : 'text-gray-600 hover:text-gray-800'}`}>
            {m === 'epochToDate' ? 'Epoch → Date' : 'Date → Epoch'}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {mode === 'epochToDate' ? 'Unix Timestamp (seconds or milliseconds)' : 'Date & Time'}
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => { setInput(e.target.value); setResult(null); setError('') }}
            onKeyDown={e => e.key === 'Enter' && convert()}
            placeholder={mode === 'epochToDate' ? 'e.g. 1700000000 or 1700000000000' : 'e.g. 2024-01-15 14:30:00'}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button onClick={convert}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
            Convert
          </button>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>

      {/* Result */}
      {result && (
        <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-3 shadow-sm">
          <h3 className="font-semibold text-gray-800 text-base">Conversion Result</h3>
          {mode === 'epochToDate' ? (
            <>
              <ResultRow label="UTC Time" value={result.utc} onCopy={copyToClipboard} />
              <ResultRow label="Local Time" value={result.local} onCopy={copyToClipboard} />
              <ResultRow label="Epoch (seconds)" value={result.seconds} onCopy={copyToClipboard} />
              <ResultRow label="Epoch (milliseconds)" value={result.ms} onCopy={copyToClipboard} />
            </>
          ) : (
            <>
              <ResultRow label="UTC Time" value={result.utc} onCopy={copyToClipboard} />
              <ResultRow label="Local Time" value={result.local} onCopy={copyToClipboard} />
              <ResultRow label="Unix Timestamp (seconds)" value={result.seconds} onCopy={copyToClipboard} />
              <ResultRow label="Unix Timestamp (ms)" value={result.ms} onCopy={copyToClipboard} />
            </>
          )}
          {copied && <p className="text-green-600 text-xs font-medium">Copied to clipboard!</p>}
        </div>
      )}
    </div>
  )
}

function ResultRow({ label, value, onCopy }: { label: string; value: string; onCopy: (v: string) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-lg">
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500 font-medium mb-0.5">{label}</p>
        <p className="font-mono text-sm text-gray-800 truncate">{value}</p>
      </div>
      <button onClick={() => onCopy(value)} className="text-xs bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors">
        Copy
      </button>
    </div>
  )
}
