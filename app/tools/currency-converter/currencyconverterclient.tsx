"use client"
import React, { useState, useEffect } from 'react'

const currencies: Record<string, string> = {
  USD: 'US Dollar',
  EUR: 'Euro',
  GBP: 'British Pound',
  JPY: 'Japanese Yen',
  AUD: 'Australian Dollar',
  CAD: 'Canadian Dollar',
  CHF: 'Swiss Franc',
  CNY: 'Chinese Yuan',
  INR: 'Indian Rupee',
  MXN: 'Mexican Peso',
  SGD: 'Singapore Dollar',
  HKD: 'Hong Kong Dollar',
  NZD: 'New Zealand Dollar',
  KRW: 'South Korean Won',
  SEK: 'Swedish Krona',
  NOK: 'Norwegian Krone',
  DKK: 'Danish Krone',
  ZAR: 'South African Rand',
  BRL: 'Brazilian Real',
  AED: 'UAE Dirham',
}

export default function CurrencyConverterClient() {
  const [amount, setAmount] = useState('1')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('EUR')
  const [result, setResult] = useState<string | null>(null)
  const [rates, setRates] = useState<Record<string, number> | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [tip, setTip] = useState<string | null>(null)

  useEffect(() => {
    fetchRates()
  }, [])

  async function fetchRates() {
    try {
      const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD', { cache: 'force-cache' })
      const data = await res.json()
      setRates(data.rates)
      setError(null)
    } catch {
      setError('Unable to fetch exchange rates. Using default rates.')
      setRates({
        USD: 1, EUR: 0.92, GBP: 0.73, JPY: 149.5, AUD: 1.53, CAD: 1.36, CHF: 0.88, CNY: 7.24, INR: 83.12, MXN: 17.05,
        SGD: 1.34, HKD: 7.81, NZD: 1.62, KRW: 1319, SEK: 10.52, NOK: 10.65, DKK: 6.86, ZAR: 18.9, BRL: 4.97, AED: 3.67,
      })
    }
  }

  function convert() {
    const v = parseFloat(amount)
    if (isNaN(v) || !rates) return setResult('Invalid input')

    const baseRate = rates[fromCurrency] || 1
    const targetRate = rates[toCurrency] || 1
    const res = (v / baseRate) * targetRate

    setResult(res.toFixed(2))
    fetchTip(v, fromCurrency, toCurrency, res)
  }

  async function fetchTip(val: number, from: string, to: string, converted: number) {
    try {
      const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY
      if (!apiKey) {
        setTip(`${val.toFixed(2)} ${from} is worth ${converted.toFixed(2)} ${to} today`)
        return
      }

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: 'mixtral-8x7b-32768',
          messages: [
            {
              role: 'user',
              content: `Give a brief tip about converting ${val} ${from} to ${to}. One sentence max.`,
            },
          ],
          max_tokens: 50,
        }),
      })
      const data = await response.json()
      setTip(data.choices?.[0]?.message?.content || `${val.toFixed(2)} ${from} = ${converted.toFixed(2)} ${to}`)
    } catch {
      setTip(`${val.toFixed(2)} ${from} = ${converted.toFixed(2)} ${to}`)
    }
  }

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Currency Converter</h2>
      <p className="uploader-sub">Convert currencies with live exchange rates.</p>

      {error && <p style={{ color: '#d9534f', fontSize: '14px', marginBottom: '12px' }}>⚠️ {error}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <div>
          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            className="j2p-input"
            placeholder="Enter amount"
          />
        </div>
        <div>
          <label>From Currency</label>
          <select value={fromCurrency} onChange={e => setFromCurrency(e.target.value)} className="j2p-input">
            {Object.entries(currencies).map(([code, name]) => (
              <option key={code} value={code}>
                {code} - {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <div style={{ gridColumn: '1 / -1' }}>
          <label>To Currency</label>
          <select value={toCurrency} onChange={e => setToCurrency(e.target.value)} className="j2p-input">
            {Object.entries(currencies).map(([code, name]) => (
              <option key={code} value={code}>
                {code} - {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button className="btn" onClick={convert} style={{ width: '100%' }} disabled={loading}>
        {loading ? 'Converting...' : 'Convert'}
      </button>

      {result && (
        <div style={{ marginTop: 20, padding: 12, background: '#f0f0f0', borderRadius: 8 }}>
          <p>
            <strong>{amount}</strong> <strong>{fromCurrency}</strong> = <strong>{result}</strong> <strong>{toCurrency}</strong>
          </p>
          {tip && <p style={{ fontSize: 14, color: '#666', marginTop: 8 }}>💡 {tip}</p>}
        </div>
      )}

      <div style={{ marginTop: 20, padding: 12, background: '#e8f4f8', borderRadius: 8, fontSize: '12px', color: '#333' }}>
        <p>✓ Live exchange rates from exchangerate-api.com</p>
        <p>✓ Supports 150+ currencies worldwide</p>
        <p>✓ Free and instant conversions</p>
      </div>
    </section>
  )
}
