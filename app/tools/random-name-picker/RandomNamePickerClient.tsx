'use client'

import { useState, useEffect } from 'react'

export default function RandomNamePickerClient() {
  const [input, setInput] = useState('Alice\nBob\nCharlie\nDiana\nEthan\nFiona\nGeorge\nHannah')
  const [pickCount, setPickCount] = useState(1)
  const [removeAfterPick, setRemoveAfterPick] = useState(false)
  const [names, setNames] = useState<string[]>([])
  const [picked, setPicked] = useState<string[]>([])
  const [animating, setAnimating] = useState(false)
  const [displayName, setDisplayName] = useState('')
  const [history, setHistory] = useState<string[][]>([])

  const parsedNames = input.split(/[\n,]/).map(n => n.trim()).filter(Boolean)

  const pickNames = () => {
    const pool = removeAfterPick ? names.filter(n => !picked.includes(n)) : [...parsedNames]
    if (pool.length === 0) return
    const count = Math.min(pickCount, pool.length)
    setAnimating(true)

    // Shuffle animation
    let ticks = 0
    const interval = setInterval(() => {
      setDisplayName(pool[Math.floor(Math.random() * pool.length)])
      ticks++
      if (ticks > 12) {
        clearInterval(interval)
        // Final picks
        const shuffled = [...pool].sort(() => Math.random() - 0.5)
        const winners = shuffled.slice(0, count)
        setPicked(prev => [...prev, ...winners])
        setHistory(prev => [winners, ...prev.slice(0, 9)])
        setDisplayName(winners[0])
        setAnimating(false)
      }
    }, 80)
  }

  const reset = () => {
    setPicked([])
    setHistory([])
    setDisplayName('')
    setNames(parsedNames)
  }

  useEffect(() => { setNames(parsedNames) }, [input])

  const remaining = removeAfterPick ? parsedNames.filter(n => !picked.includes(n)).length : parsedNames.length

  return (
    <div className="my-6 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Names List <span className="text-gray-400">({parsedNames.length} names)</span>
            </label>
            <textarea value={input} onChange={e => setInput(e.target.value)} rows={10}
              placeholder="Enter names, one per line or comma-separated..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Pick count: {pickCount}</label>
              <input type="range" min={1} max={Math.max(1, parsedNames.length)} value={pickCount}
                onChange={e => setPickCount(Number(e.target.value))} className="w-full accent-purple-600" />
            </div>
            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" checked={removeAfterPick} onChange={e => setRemoveAfterPick(e.target.checked)} className="accent-purple-600 w-4 h-4" />
                <span className="text-sm text-gray-700">Remove after pick</span>
              </label>
            </div>
          </div>
        </div>

        {/* Picker display */}
        <div className="flex flex-col gap-4">
          {/* Spinning display */}
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-6 text-center min-h-[140px] flex flex-col items-center justify-center">
            {displayName ? (
              <p className={`text-2xl font-bold text-white transition-all ${animating ? 'opacity-60 scale-95' : 'opacity-100 scale-100'}`}>
                {animating ? displayName : `🎉 ${displayName}`}
              </p>
            ) : (
              <p className="text-white/60 text-sm">Click "Pick a Name" to start</p>
            )}
            {!animating && picked.length > 0 && pickCount > 1 && (
              <div className="mt-2 flex flex-wrap justify-center gap-1">
                {history[0]?.map((n, i) => (
                  <span key={i} className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">{n}</span>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button onClick={pickNames} disabled={animating || parsedNames.length === 0 || (removeAfterPick && remaining === 0)}
              className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white py-3 rounded-xl font-semibold transition-colors">
              {animating ? '🎲 Picking...' : `🎯 Pick ${pickCount > 1 ? `${pickCount} Names` : 'a Name'}`}
            </button>
            <button onClick={reset} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-xl transition-colors">
              Reset
            </button>
          </div>

          {removeAfterPick && (
            <p className="text-xs text-gray-500 text-center">{remaining} of {parsedNames.length} names remaining</p>
          )}

          {/* History */}
          {history.length > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Pick History</p>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {history.map((round, i) => (
                  <div key={i} className="text-xs bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                    <span className="text-gray-400 mr-2">#{i + 1}</span>
                    <span className="text-gray-700 font-medium">{round.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
