'use client'

import { useState } from 'react'

export default function ColorHarmonyGeneratorClient() {
  const [baseColor, setBaseColor] = useState('#FF6B6B')
  const [harmonyType, setHarmonyType] = useState('complementary')

  const hexToHsb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    if (!result) return { h: 0, s: 0, b: 0 }

    let r = parseInt(result[1], 16) / 255
    let g = parseInt(result[2], 16) / 255
    let b = parseInt(result[3], 16) / 255

    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    const brightness = max
    const saturation = max === 0 ? 0 : (max - min) / max

    let hue = 0
    if (max !== min) {
      const d = max - min
      switch (max) {
        case r:
          hue = 60 * (((g - b) / d + (g < b ? 6 : 0)) % 6)
          break
        case g:
          hue = 60 * (((b - r) / d + 2) % 6)
          break
        case b:
          hue = 60 * (((r - g) / d + 4) % 6)
          break
      }
    }

    return { h: hue, s: saturation, b: brightness }
  }

  const hsbToHex = (h: number, s: number, b: number) => {
    const c = b * s
    const x = c * (1 - (((h / 60) % 2) - 1))
    const m = b - c

    let r = 0,
      g = 0,
      bn = 0
    if (h < 60) {
      r = c
      g = x
      bn = 0
    } else if (h < 120) {
      r = x
      g = c
      bn = 0
    } else if (h < 180) {
      r = 0
      g = c
      bn = x
    } else if (h < 240) {
      r = 0
      g = x
      bn = c
    } else if (h < 300) {
      r = x
      g = 0
      bn = c
    } else {
      r = c
      g = 0
      bn = x
    }

    const toHex = (n: number) => {
      const hex = Math.round((n + m) * 255).toString(16)
      return hex.length === 1 ? '0' + hex : hex
    }

    return `#${toHex(r)}${toHex(g)}${toHex(bn)}`.toUpperCase()
  }

  const generateHarmony = () => {
    const base = hexToHsb(baseColor)
    const colors: string[] = [baseColor]

    switch (harmonyType) {
      case 'complementary':
        colors.push(hsbToHex((base.h + 180) % 360, base.s, base.b))
        break
      case 'analogous':
        colors.push(hsbToHex((base.h + 30) % 360, base.s, base.b))
        colors.push(hsbToHex((base.h - 30 + 360) % 360, base.s, base.b))
        break
      case 'triadic':
        colors.push(hsbToHex((base.h + 120) % 360, base.s, base.b))
        colors.push(hsbToHex((base.h + 240) % 360, base.s, base.b))
        break
      case 'tetradic':
        colors.push(hsbToHex((base.h + 90) % 360, base.s, base.b))
        colors.push(hsbToHex((base.h + 180) % 360, base.s, base.b))
        colors.push(hsbToHex((base.h + 270) % 360, base.s, base.b))
        break
    }

    return colors
  }

  const colors = generateHarmony()

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Color Harmony Generator</h2>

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

      <div style={{ marginBottom: '20px' }}>
        <label>
          Harmony Type:
          <select
            value={harmonyType}
            onChange={(e) => setHarmonyType(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          >
            <option value="complementary">Complementary</option>
            <option value="analogous">Analogous</option>
            <option value="triadic">Triadic</option>
            <option value="tetradic">Tetradic</option>
          </select>
        </label>
      </div>

      <h3>Generated Harmony</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '10px' }}>
        {colors.map((color, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '100%',
                height: '100px',
                backgroundColor: color,
                borderRadius: '4px',
                marginBottom: '8px',
              }}
            />
            <code style={{ fontSize: '12px' }}>{color}</code>
          </div>
        ))}
      </div>
    </div>
  )
}
