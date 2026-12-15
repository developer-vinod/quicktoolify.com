"use client"
import React, { useState, useEffect } from 'react'

const POPULAR_CURRENCIES = ['USD','EUR','GBP','INR','JPY','AUD','CAD','CHF','CNY','AED','SGD','HKD','MXN','BRL','ZAR','KRW','NZD','SEK','NOK','DKK','THB','MYR','IDR','PHP','PKR','BDT','TRY','SAR','QAR','KWD','EGP','NGN','KES','UAH','CZK','PLN','HUF','RON','ILS','TWD','VND','ARS','CLP','COP','PEN'];

const CURRENCY_NAMES: Record<string,string> = {
  USD:'US Dollar',EUR:'Euro',GBP:'British Pound',INR:'Indian Rupee',JPY:'Japanese Yen',
  AUD:'Australian Dollar',CAD:'Canadian Dollar',CHF:'Swiss Franc',CNY:'Chinese Yuan',
  AED:'UAE Dirham',SGD:'Singapore Dollar',HKD:'Hong Kong Dollar',MXN:'Mexican Peso',
  BRL:'Brazilian Real',ZAR:'South African Rand',KRW:'South Korean Won',NZD:'New Zealand Dollar',
  SEK:'Swedish Krona',NOK:'Norwegian Krone',DKK:'Danish Krone',THB:'Thai Baht',
  MYR:'Malaysian Ringgit',IDR:'Indonesian Rupiah',PHP:'Philippine Peso',PKR:'Pakistani Rupee',
  BDT:'Bangladeshi Taka',TRY:'Turkish Lira',SAR:'Saudi Riyal',QAR:'Qatari Riyal',
  KWD:'Kuwaiti Dinar',EGP:'Egyptian Pound',NGN:'Nigerian Naira',KES:'Kenyan Shilling',
  UAH:'Ukrainian Hryvnia',CZK:'Czech Koruna',PLN:'Polish Zloty',HUF:'Hungarian Forint',
  RON:'Romanian Leu',ILS:'Israeli Shekel',TWD:'Taiwan Dollar',VND:'Vietnamese Dong',
  ARS:'Argentine Peso',CLP:'Chilean Peso',COP:'Colombian Peso',PEN:'Peruvian Sol',
};

const FLAG: Record<string,string> = {
  USD:'🇺🇸',EUR:'🇪🇺',GBP:'🇬🇧',INR:'🇮🇳',JPY:'🇯🇵',AUD:'🇦🇺',CAD:'🇨🇦',CHF:'🇨🇭',
  CNY:'🇨🇳',AED:'🇦🇪',SGD:'🇸🇬',HKD:'🇭🇰',MXN:'🇲🇽',BRL:'🇧🇷',ZAR:'🇿🇦',KRW:'🇰🇷',
  NZD:'🇳🇿',SEK:'🇸🇪',NOK:'🇳🇴',DKK:'🇩🇰',THB:'🇹🇭',MYR:'🇲🇾',IDR:'🇮🇩',PHP:'🇵🇭',
  PKR:'🇵🇰',BDT:'🇧🇩',TRY:'🇹🇷',SAR:'🇸🇦',QAR:'🇶🇦',KWD:'🇰🇼',EGP:'🇪🇬',NGN:'🇳🇬',
  KES:'🇰🇪',UAH:'🇺🇦',CZK:'🇨🇿',PLN:'🇵🇱',HUF:'🇭🇺',RON:'🇷🇴',ILS:'🇮🇱',TWD:'🇹🇼',
  VND:'🇻🇳',ARS:'🇦🇷',CLP:'🇨🇱',COP:'🇨🇴',PEN:'🇵🇪',
};

export default function CurrencyConverterClient() {
  const [amount, setAmount]       = useState('1')
  const [from, setFrom]           = useState('USD')
  const [to, setTo]               = useState('INR')
  const [rates, setRates]         = useState<Record<string,number> | null>(null)
  const [rateSource, setRateSource] = useState('')
  const [loading, setLoading]     = useState(false)
  const [result, setResult]       = useState<number | null>(null)
  const [error, setError]         = useState('')
  const [lastUpdated, setLastUpdated] = useState('')
  const [multiResults, setMultiResults] = useState<{code:string,val:number}[]>([])

  useEffect(() => { loadRates() }, [])

  async function loadRates() {
    setLoading(true)
    try {
      const r = await fetch('/api/exchange-rates')
      const d = await r.json()
      setRates(d.rates)
      setRateSource(d.source === 'live' ? '🟢 Live rates' : '🟡 Cached rates')
      setLastUpdated(new Date().toLocaleTimeString())
    } catch {
      setError('Could not load exchange rates')
    } finally {
      setLoading(false)
    }
  }

  function convert() {
    if (!rates) return
    const v = parseFloat(amount)
    if (isNaN(v) || v < 0) { setError('Enter a valid amount'); return }
    setError('')
    const base  = rates[from] || 1
    const target = rates[to] || 1
    const res = (v / base) * target
    setResult(res)

    // Multi-currency comparison — top 8 popular currencies
    const popular = ['USD','EUR','GBP','INR','JPY','AUD','CAD','AED'].filter(c => c !== from)
    setMultiResults(popular.map(code => ({
      code,
      val: (v / base) * (rates[code] || 1)
    })))
  }

  function swap() {
    setFrom(to); setTo(from); setResult(null); setMultiResults([])
  }

  const rate = rates && result !== null
    ? (result / parseFloat(amount || '1')).toFixed(4)
    : null

  return (
    <section className="uploader-section">
      <div style={{ maxWidth: 560, margin: '0 auto' }}>

        {/* Amount input */}
        <div style={{ marginBottom: 12 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>Amount</label>
          <input
            type="number" value={amount} min="0"
            onChange={e => { setAmount(e.target.value); setResult(null) }}
            onKeyDown={e => e.key === 'Enter' && convert()}
            className="j2p-input"
            placeholder="Enter amount"
            style={{ fontSize: 20, fontWeight: 700, padding: '10px 14px' }}
          />
        </div>

        {/* From / Swap / To */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', marginBottom: 16 }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>From</label>
            <select value={from} onChange={e => { setFrom(e.target.value); setResult(null) }} className="j2p-input">
              {POPULAR_CURRENCIES.map(c => (
                <option key={c} value={c}>{FLAG[c] || ''} {c} — {CURRENCY_NAMES[c] || c}</option>
              ))}
            </select>
          </div>

          <button onClick={swap} title="Swap currencies"
            style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f8fafc', cursor: 'pointer', fontSize: 18, flexShrink: 0, marginBottom: 1 }}>
            ⇄
          </button>

          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 4 }}>To</label>
            <select value={to} onChange={e => { setTo(e.target.value); setResult(null) }} className="j2p-input">
              {POPULAR_CURRENCIES.map(c => (
                <option key={c} value={c}>{FLAG[c] || ''} {c} — {CURRENCY_NAMES[c] || c}</option>
              ))}
            </select>
          </div>
        </div>

        <button onClick={convert} disabled={loading || !rates} className="btn"
          style={{ width: '100%', padding: '12px', fontSize: 15, fontWeight: 700, marginBottom: 16 }}>
          {loading ? '⏳ Loading rates...' : '💱 Convert'}
        </button>

        {error && <p style={{ color: '#dc2626', fontSize: 13, marginBottom: 12 }}>⚠️ {error}</p>}

        {/* Result */}
        {result !== null && (
          <div style={{ padding: 20, background: 'linear-gradient(135deg, #667eea22, #764ba222)', borderRadius: 12, border: '1px solid #c7d2fe', marginBottom: 16, textAlign: 'center' }}>
            <div style={{ fontSize: 13, color: '#6366f1', fontWeight: 600, marginBottom: 4 }}>
              {FLAG[from]} {parseFloat(amount).toLocaleString()} {from} =
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: '#1e1b4b' }}>
              {FLAG[to]} {result.toLocaleString('en-US', { maximumFractionDigits: result > 100 ? 0 : 4 })} {to}
            </div>
            {rate && (
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 6 }}>
                1 {from} = {rate} {to}
              </div>
            )}
          </div>
        )}

        {/* Multi-currency */}
        {multiResults.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <h4 style={{ fontSize: 13, color: '#64748b', fontWeight: 600, marginBottom: 8 }}>
              {parseFloat(amount)} {from} in other currencies:
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 8 }}>
              {multiResults.map(r => (
                <div key={r.code} style={{ padding: '10px 12px', background: '#f8fafc', borderRadius: 8, border: '1px solid #e5e7eb' }}>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{FLAG[r.code]} {r.code}</div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>
                    {r.val.toLocaleString('en-US', { maximumFractionDigits: r.val > 100 ? 0 : 2 })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Source info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#94a3b8', padding: '8px 12px', background: '#f8fafc', borderRadius: 8 }}>
          <span>{rateSource}</span>
          <span>Updated: {lastUpdated}</span>
          <button onClick={loadRates} style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontSize: 11, padding: 0 }}>
            🔄 Refresh
          </button>
        </div>
      </div>
    </section>
  )
}
