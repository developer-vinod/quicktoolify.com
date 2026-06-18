"use client"
import React, { useState } from 'react'

const conversions: Record<string, Record<string, number>> = {
  length: { m: 1, km: 0.001, cm: 100, mm: 1000, mi: 0.000621371, yd: 1.09361, ft: 3.28084, in: 39.3701 },
  weight: { kg: 1, g: 1000, mg: 1000000, lb: 2.20462, oz: 35.274, t: 0.001 },
  temperature: { c: 1, f: 1.8, k: 1 },
  volume: { l: 1, ml: 1000, gal: 0.264172, pt: 2.11338, fl_oz: 33.814 },
}

const categories = ['length', 'weight', 'temperature', 'volume']
const unitLabels: Record<string, Record<string, string>> = {
  length: { m: 'Meter', km: 'Kilometer', cm: 'Centimeter', mm: 'Millimeter', mi: 'Mile', yd: 'Yard', ft: 'Foot', in: 'Inch' },
  weight: { kg: 'Kilogram', g: 'Gram', mg: 'Milligram', lb: 'Pound', oz: 'Ounce', t: 'Tonne' },
  temperature: { c: 'Celsius', f: 'Fahrenheit', k: 'Kelvin' },
  volume: { l: 'Liter', ml: 'Milliliter', gal: 'Gallon', pt: 'Pint', fl_oz: 'Fluid Ounce' },
}

export default function UnitConverterClient() {
  const [category, setCategory] = useState('length')
  const [value, setValue] = useState('1')
  const [fromUnit, setFromUnit] = useState('m')
  const [toUnit, setToUnit] = useState('km')
  const [result, setResult] = useState<string | null>(null)
  const [tip, setTip] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function convert() {
    const v = parseFloat(value)
    if (isNaN(v)) return setResult('Invalid input')

    let res = 0
    if (category === 'temperature') {
      const toC = fromUnit === 'c' ? v : fromUnit === 'f' ? (v - 32) * 5 / 9 : v - 273.15
      res = toUnit === 'c' ? toC : toUnit === 'f' ? toC * 9 / 5 + 32 : toC + 273.15
    } else {
      const from = conversions[category][fromUnit]
      const to = conversions[category][toUnit]
      res = (v * from) / to
    }

    setResult(res.toFixed(6).replace(/\.?0+$/, ''))
    fetchTip(v, fromUnit, toUnit)
  }

  async function fetchTip(val: number, from: string, to: string) {
    setLoading(true)
    try {
      const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY
      if (!apiKey) {
        setTip('Conversion ready!')
        setLoading(false)
        return
      }

      const fromLabel = unitLabels[category][from]
      const toLabel = unitLabels[category][to]
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: 'mixtral-8x7b-32768',
          messages: [{ role: 'user', content: `Give a quick conversion tip for ${val} ${fromLabel} to ${toLabel}. One sentence max.` }],
          max_tokens: 50,
        }),
      })
      const data = await response.json()
      setTip(data.choices?.[0]?.message?.content || 'Conversion complete!')
    } catch {
      setTip('Conversion complete!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Unit Converter</h2>
      <p className="uploader-sub">Convert between different units instantly.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <div>
          <label>Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)} className="j2p-input">
            {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
          </select>
        </div>
        <div>
          <label>Value</label>
          <input type="number" value={value} onChange={e => setValue(e.target.value)} className="j2p-input" placeholder="Enter value" />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        <div>
          <label>From</label>
          <select value={fromUnit} onChange={e => setFromUnit(e.target.value)} className="j2p-input">
            {Object.entries(unitLabels[category] || {}).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <div>
          <label>To</label>
          <select value={toUnit} onChange={e => setToUnit(e.target.value)} className="j2p-input">
            {Object.entries(unitLabels[category] || {}).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      </div>
      <button className="btn" onClick={convert} style={{ width: '100%' }} disabled={loading}>
        {loading ? 'Converting...' : 'Convert'}
      </button>
      {result && (
        <div style={{ marginTop: 20, padding: 12, background: '#f0f0f0', borderRadius: 8 }}>
          <p><strong>{value} {unitLabels[category][fromUnit]}</strong> = <strong>{result} {unitLabels[category][toUnit]}</strong></p>
          {tip && <p style={{ fontSize: 14, color: '#666', marginTop: 8 }}>💡 {tip}</p>}
        </div>
      )}
    </section>
  )
}
