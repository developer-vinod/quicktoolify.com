'use client'

import { useState } from 'react'

type Base = 'decimal' | 'binary' | 'octal' | 'hex'

const BASE_CONFIG: Record<Base, { label: string; radix: number; prefix: string; placeholder: string }> = {
  decimal: { label: 'Decimal (Base 10)', radix: 10, prefix: '', placeholder: 'e.g. 255' },
  binary:  { label: 'Binary (Base 2)',   radix: 2,  prefix: '0b', placeholder: 'e.g. 11111111' },
  octal:   { label: 'Octal (Base 8)',    radix: 8,  prefix: '0o', placeholder: 'e.g. 377' },
  hex:     { label: 'Hex (Base 16)',     radix: 16, prefix: '0x', placeholder: 'e.g. FF' },
}

export default function NumberBaseConverterClient() {
  const [inputBase, setInputBase] = useState<Base>('decimal')
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  const parseValue = (v: string, base: Base): bigint | null => {
    const clean = v.trim().replace(/^0[boxBOX]/, '')
    if (!clean) return null
    try {
      return BigInt(`0${BASE_CONFIG[base].prefix}${clean}`)
    } catch {
      return null
    }
  }

  const num = parseValue(value, inputBase)
  const isValid = value.trim() !== '' && num !== null

  const results: Record<Base, string> = {
    decimal: isValid ? num!.toString(10) : '',
    binary:  isValid ? num!.toString(2) : '',
    octal:   isValid ? num!.toString(8) : '',
    hex:     isValid ? num!.toString(16).toUpperCase() : '',
  }

  const handleChange = (v: string) => {
    setValue(v)
    setError('')
    if (v.trim() && parseValue(v, inputBase) === null) {
      setError(`Invalid ${BASE_CONFIG[inputBase].label} value`)
    }
  }

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="my-6 space-y-5">
      {/* Input base selector */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Input Base</label>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(BASE_CONFIG) as Base[]).map(b => (
            <button key={b} onClick={() => { setInputBase(b); setValue(''); setError('') }}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${inputBase === b ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700 border-gray-300 hover:border-green-400'}`}>
              {BASE_CONFIG[b].label}
            </button>
          ))}
        </div>
      </div>

      {/* Input field */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Enter {BASE_CONFIG[inputBase].label} Number</label>
        <input
          type="text"
          value={value}
          onChange={e => handleChange(e.target.value)}
          placeholder={BASE_CONFIG[inputBase].placeholder}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 font-mono text-base focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(Object.keys(BASE_CONFIG) as Base[]).map(b => (
          <div key={b} className={`bg-white border rounded-xl p-4 ${inputBase === b ? 'border-green-400 bg-green-50' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{BASE_CONFIG[b].label}</span>
              {results[b] && (
                <button onClick={() => copy(results[b], b)}
                  className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-2 py-1 rounded transition-colors">
                  {copied === b ? '✓ Copied' : 'Copy'}
                </button>
              )}
            </div>
            <p className="font-mono text-base font-bold text-gray-800 break-all min-h-[1.5rem]">
              {results[b] || <span className="text-gray-500">—</span>}
            </p>
          </div>
        ))}
      </div>

      {/* Quick reference */}
      <details className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <summary className="font-medium text-gray-700 cursor-pointer select-none">Quick Reference Table</summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm text-center border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-3 py-2 border border-gray-200">Decimal</th>
                <th className="px-3 py-2 border border-gray-200">Binary</th>
                <th className="px-3 py-2 border border-gray-200">Octal</th>
                <th className="px-3 py-2 border border-gray-200">Hex</th>
              </tr>
            </thead>
            <tbody>
              {[0,1,2,4,8,10,15,16,32,64,128,255].map(n => (
                <tr key={n} className="hover:bg-gray-50">
                  <td className="px-3 py-1 border border-gray-200 font-mono">{n}</td>
                  <td className="px-3 py-1 border border-gray-200 font-mono">{n.toString(2)}</td>
                  <td className="px-3 py-1 border border-gray-200 font-mono">{n.toString(8)}</td>
                  <td className="px-3 py-1 border border-gray-200 font-mono">{n.toString(16).toUpperCase()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  )
}
