'use client'

import { useState } from 'react'

export default function ColorThesaurusClient() {
  const [baseColor, setBaseColor] = useState('#FF6B6B')
  const [variations, setVariations] = useState<string[]>([])

  const generateVariations = () => {
    const hexToRgb = (hex: string) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
      return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
          }
        : { r: 0, g: 0, b: 0 }
    }

    const rgbToHex = (r: number, g: number, b: number) => {
      const toHex = (n: number) => {
        const hex = Math.max(0, Math.min(255, Math.round(n))).toString(16)
        return hex.length === 1 ? '0' + hex : hex
      }
      return (`#${toHex(r)}${toHex(g)}${toHex(b)}`).toUpperCase()
    }

    const rgb = hexToRgb(baseColor)
    const colors: string[] = [baseColor]

    // Tints (add white)
    for (let i = 1; i <= 3; i++) {
      const factor = i * 0.25
      colors.push(rgbToHex(rgb.r + (255 - rgb.r) * factor, rgb.g + (255 - rgb.g) * factor, rgb.b + (255 - rgb.b) * factor))
    }

    // Shades (add black)
    for (let i = 1; i <= 3; i++) {
      const factor = i * 0.25
      colors.push(rgbToHex(rgb.r * (1 - factor), rgb.g * (1 - factor), rgb.b * (1 - factor)))
    }

    setVariations(colors)
  }

  const handleGenerateVariations = () => {
    generateVariations()
  }

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Color Thesaurus</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Base Color:
          <input
            type="color"
            value={baseColor}
            onChange={(e) => setBaseColor(e.target.value)}
            style={{ marginLeft: '10px' }}
          />
          <span style={{ marginLeft: '10px' }}>{baseColor}</span>
        </label>
      </div>

      <button
        onClick={handleGenerateVariations}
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
        Generate Variations
      </button>

      {variations.length > 0 && (
        <div>
          <h3>Color Variations</h3>
          <div style={{ marginBottom: '20px' }}>
            <h4>Tints (Mixed with White)</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '20px' }}>
              {variations
                .slice(0, 4)
                .map((color, i) => (
                  <div key={`tint-${i}`} style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        width: '100%',
                        height: '100px',
                        backgroundColor: color,
                        borderRadius: '4px',
                        marginBottom: '8px',
                        border: '1px solid #ddd',
                      }}
                    />
                    <code style={{ fontSize: '11px', wordBreak: 'break-all' }}>{color}</code>
                  </div>
                ))}
            </div>
          </div>

          <div>
            <h4>Shades (Mixed with Black)</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
              {variations
                .slice(4)
                .map((color, i) => (
                  <div key={`shade-${i}`} style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        width: '100%',
                        height: '100px',
                        backgroundColor: color,
                        borderRadius: '4px',
                        marginBottom: '8px',
                        border: '1px solid #ddd',
                      }}
                    />
                    <code style={{ fontSize: '11px', wordBreak: 'break-all' }}>{color}</code>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {variations.length === 0 && (
        <p style={{ color: '#666', fontStyle: 'italic' }}>Click "Generate Variations" to see tints and shades of your color</p>
      )}
    </div>
  )
}
