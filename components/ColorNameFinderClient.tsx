'use client'

import { useState } from 'react'

export default function ColorNameFinderClient() {
  const [hexInput, setHexInput] = useState('#FF6B6B')
  const [colorName, setColorName] = useState('Strawberry')

  const colorDatabase: Record<string, string> = {
    '#FF0000': 'Red',
    '#00FF00': 'Lime',
    '#0000FF': 'Blue',
    '#FFFF00': 'Yellow',
    '#FF00FF': 'Magenta',
    '#00FFFF': 'Cyan',
    '#FFFFFF': 'White',
    '#000000': 'Black',
    '#808080': 'Gray',
    '#FF6B6B': 'Strawberry',
    '#4ECDC4': 'Turquoise',
    '#45B7D1': 'Sky Blue',
    '#FFA07A': 'Light Salmon',
    '#98D8C8': 'Mint',
    '#F7DC6F': 'Golden',
  }

  const findClosestColor = (hex: string): [string, string] => {
    const normalized = hex.toUpperCase().padEnd(7, '0')

    if (colorDatabase[normalized]) {
      return [normalized, colorDatabase[normalized]]
    }

    let closest = Object.keys(colorDatabase)[0]
    let minDistance = Infinity

    Object.keys(colorDatabase).forEach((key) => {
      const distance = calculateColorDistance(hex, key)
      if (distance < minDistance) {
        minDistance = distance
        closest = key
      }
    })

    return [closest, colorDatabase[closest]]
  }

  const calculateColorDistance = (hex1: string, hex2: string) => {
    const toRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
          }
        : { r: 0, g: 0, b: 0 }
    }

    const rgb1 = toRgb(hex1)
    const rgb2 = toRgb(hex2)

    return Math.sqrt(
      Math.pow(rgb1.r - rgb2.r, 2) + Math.pow(rgb1.g - rgb2.g, 2) + Math.pow(rgb1.b - rgb2.b, 2)
    )
  }

  const handleFindColor = () => {
    const [, name] = findClosestColor(hexInput)
    setColorName(name)
  }

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Color Name Finder</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Enter HEX Color:
          <input
            type="text"
            value={hexInput}
            onChange={(e) => setHexInput(e.target.value)}
            placeholder="#FF6B6B"
            style={{ marginLeft: '10px', padding: '5px', width: '150px' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="color"
          value={hexInput || '#000000'}
          onChange={(e) => setHexInput(e.target.value)}
          style={{ marginRight: '10px', cursor: 'pointer', width: '60px', height: '60px' }}
        />
      </div>

      <button
        onClick={handleFindColor}
        style={{
          padding: '10px 20px',
          marginBottom: '20px',
          cursor: 'pointer',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
        }}
      >
        Find Color Name
      </button>

      <div style={{ padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
        <div
          style={{
            width: '100%',
            height: '150px',
            backgroundColor: hexInput || '#000000',
            borderRadius: '4px',
            marginBottom: '15px',
          }}
        />
        <p>
          <strong>HEX:</strong> {hexInput}
        </p>
        <p>
          <strong>Color Name:</strong> {colorName}
        </p>
      </div>

      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e8f4f8', borderRadius: '4px' }}>
        <h3 style={{ marginTop: 0 }}>Popular Colors</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: '10px' }}>
          {Object.entries(colorDatabase)
            .slice(0, 12)
            .map(([hex, name]) => (
              <div
                key={hex}
                onClick={() => {
                  setHexInput(hex)
                  setColorName(name)
                }}
                style={{
                  cursor: 'pointer',
                  textAlign: 'center',
                  padding: '5px',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '60px',
                    backgroundColor: hex,
                    borderRadius: '4px',
                    marginBottom: '5px',
                  }}
                />
                <small>{name}</small>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
