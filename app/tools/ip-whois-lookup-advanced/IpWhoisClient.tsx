'use client'

import { useState } from 'react'

interface IpData {
  ip: string
  city: string
  region: string
  country: string
  country_name: string
  postal: string
  latitude: number
  longitude: number
  timezone: string
  org: string
  asn?: string
}

export default function IpWhoisClient() {
  const [input, setInput] = useState('')
  const [data, setData] = useState<IpData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  const lookup = async () => {
    setError(''); setData(null); setLoading(true)
    try {
      const target = input.trim() || 'json'
      const res = await fetch(`https://ipapi.co/${target}/json/`)
      if (!res.ok) throw new Error('Lookup failed')
      const json = await res.json()
      if (json.error) throw new Error(json.reason || 'Invalid IP address')
      setData(json)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Lookup failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const copy = (val: string, key: string) => {
    navigator.clipboard.writeText(val)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  const copyAll = () => {
    if (data) copy(JSON.stringify(data, null, 2), 'all')
  }

  return (
    <div className="my-6 space-y-5">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && lookup()}
          placeholder="Enter IP address (leave blank for your IP)"
          className="flex-1 border border-gray-300 rounded-xl px-4 py-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button onClick={lookup} disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-6 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap">
          {loading ? 'Looking up...' : 'Lookup'}
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>
      )}

      {data && (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-blue-50">
            <div>
              <p className="text-xs text-blue-500 font-medium uppercase tracking-wide">IP Address</p>
              <p className="text-xl font-mono font-bold text-blue-800">{data.ip}</p>
            </div>
            <button onClick={copyAll}
              className="text-sm bg-white border border-blue-200 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-medium transition-colors">
              {copied === 'all' ? '✓ Copied' : 'Copy JSON'}
            </button>
          </div>
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Country', value: `${data.country_name} (${data.country})` },
              { label: 'Region', value: data.region },
              { label: 'City', value: data.city },
              { label: 'Postal Code', value: data.postal || 'N/A' },
              { label: 'Timezone', value: data.timezone },
              { label: 'Organization / ISP', value: data.org },
              { label: 'Latitude', value: data.latitude?.toString() },
              { label: 'Longitude', value: data.longitude?.toString() },
            ].map(row => row.value && (
              <div key={row.label} className="flex items-center justify-between bg-gray-50 rounded-lg p-3 gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 font-medium">{row.label}</p>
                  <p className="text-sm font-semibold text-gray-800 truncate">{row.value}</p>
                </div>
                <button onClick={() => copy(row.value!, row.label)}
                  className="text-xs bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 px-2 py-1 rounded shrink-0 transition-colors">
                  {copied === row.label ? '✓' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
          {data.latitude && data.longitude && (
            <div className="px-5 pb-5">
              <a href={`https://www.google.com/maps?q=${data.latitude},${data.longitude}`} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium">
                📍 View on Google Maps
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
