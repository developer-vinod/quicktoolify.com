"use client"
import React, { useState } from 'react'

export default function RandomNamePickerClient() {
  const [names, setNames] = useState('Alice\nBob\nCharlie\nDiana\nEve\nFrank\nGrace\nHenry')
  const [selected, setSelected] = useState<string | null>(null)
  const [history, setHistory] = useState<string[]>([])

  function pickRandom() {
    const nameList = names
      .split('\n')
      .map(n => n.trim())
      .filter(n => n.length > 0)

    if (nameList.length === 0) {
      alert('Please enter at least one name!')
      return
    }

    const picked = nameList[Math.floor(Math.random() * nameList.length)]
    setSelected(picked)
    setHistory([picked, ...history])
  }

  function pickMultiple() {
    const count = prompt('How many names to pick?', '3')
    if (!count) return

    const num = parseInt(count)
    const nameList = names
      .split('\n')
      .map(n => n.trim())
      .filter(n => n.length > 0)

    if (num > nameList.length) {
      alert(`Not enough names! You have ${nameList.length} names.`)
      return
    }

    const shuffled = [...nameList].sort(() => Math.random() - 0.5)
    const picked = shuffled.slice(0, num)
    setSelected(picked.join(', '))
    setHistory([...picked, ...history])
  }

  const nameList = names.split('\n').map(n => n.trim()).filter(n => n.length > 0).length

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Random Name Picker</h2>
      <p className="uploader-sub">Pick random names from your list for contests, games, or decisions.</p>

      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Enter Names (one per line)</label>
        <textarea
          value={names}
          onChange={e => setNames(e.target.value)}
          className="j2p-input"
          style={{ minHeight: 120, resize: 'vertical', fontFamily: 'monospace' }}
          placeholder="Alice&#10;Bob&#10;Charlie&#10;Diana"
        />
        <p style={{ fontSize: '12px', color: '#666', marginTop: 4 }}>
          Total names: <strong>{nameList}</strong>
        </p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <button className="btn" onClick={pickRandom} style={{ flex: 1, padding: '10px 20px' }} disabled={nameList === 0}>
          🎯 Pick One
        </button>
        <button className="btn" onClick={pickMultiple} style={{ flex: 1, padding: '10px 20px' }} disabled={nameList === 0}>
          🎲 Pick Multiple
        </button>
      </div>

      {selected && (
        <div style={{ padding: 20, background: '#dcfce7', borderRadius: 8, marginBottom: 20, textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '12px', color: '#666', marginBottom: 8 }}>Selected</p>
          <h2 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#16a34a' }}>{selected}</h2>
        </div>
      )}

      {history.length > 0 && (
        <div style={{ padding: 12, background: '#f0f0f0', borderRadius: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 'bold' }}>Pick History</h3>
            <button
              className="btn"
              onClick={() => setHistory([])}
              style={{ padding: '4px 12px', fontSize: '12px', background: '#ef4444' }}
            >
              Clear
            </button>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', maxHeight: 200, overflowY: 'auto' }}>
            {history.map((name, i) => (
              <span
                key={i}
                style={{
                  padding: '6px 12px',
                  background: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: 4,
                  fontSize: '12px',
                  fontWeight: '500',
                }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: 20, padding: 12, background: '#e8f4f8', borderRadius: 8, fontSize: '12px', color: '#333' }}>
        <p>✓ Pick single or multiple random names</p>
        <p>✓ Perfect for contests, games, and drawings</p>
        <p>✓ View pick history and statistics</p>
      </div>
    </section>
  )
}
