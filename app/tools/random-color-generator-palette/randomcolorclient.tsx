'use client'

import { useState } from 'react'

export default function RandomColorClient() {
  const [colors, setColors] = useState<string[]>([])
  const [format, setFormat] = useState('hex')
  const [count, setCount] = useState('5')

  const generateColors = () => {
    const num = parseInt(count) || 5
    const newColors = []

    for (let i = 0; i < num; i++) {
      const hex = '#' + Math.floor(Math.random() * 16777215).toString(16)
      newColors.push(hex)
    }

    setColors(newColors)
  }

  const formatColor = (hex: string) => {
    if (format === 'hex') return hex
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgb(${r}, ${g}, ${b})`
  }

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(formatColor(color))
    alert('Color copied to clipboard!')
  }

  return (
    <div style={{ maxWidth: '700px', margin: '20px auto', padding: '20px' }}>
      <h2>Random Color Generator</h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
        <div>
          <label>
            <strong>Number of Colors:</strong>
            <input
              type="number"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              min="1"
              max="20"
              style={{ marginTop: '8px', padding: '10px', width: '100%', borderRadius: '4px', border: '1px solid #d1d5db' }}
            />
          </label>
        </div>
        <div>
          <label>
            <strong>Format:</strong>
            <select value={format} onChange={(e) => setFormat(e.target.value)} style={{ marginTop: '8px', padding: '10px', width: '100%' }}>
              <option value="hex">HEX</option>
              <option value="rgb">RGB</option>
            </select>
          </label>
        </div>
      </div>

      <button
        onClick={generateColors}
        style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          backgroundColor: '#ec4899',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
      >
        🎨 Generate Colors
      </button>

      {colors.length > 0 && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px' }}>
            {colors.map((color, idx) => (
              <div
                key={idx}
                onClick={() => copyColor(color)}
                style={{
                  height: '120px',
                  backgroundColor: color,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'white',
                  textShadow: '0 0 3px rgba(0,0,0,0.5)',
                  fontWeight: 'bold',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={(e) => ((e.currentTarget as any).style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => ((e.currentTarget as any).style.transform = 'scale(1)')}
              >
                <div>{formatColor(color)}</div>
                <div style={{ fontSize: '12px', marginTop: '5px' }}>Click to copy</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
