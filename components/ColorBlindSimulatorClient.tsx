'use client'

import { useState } from 'react'

export default function ColorBlindSimulatorClient() {
  const [selectedColor, setSelectedColor] = useState('#FF0000')
  const [blindnessType, setBlindnessType] = useState('normal')

  const simulate = (hex: string, type: string) => {
    if (type === 'normal') return hex

    const rgb = hexToRgb(hex)
    if (!rgb) return hex

    let simulated = { ...rgb }

    switch (type) {
      case 'protanopia':
        simulated = protanopia(rgb)
        break
      case 'deuteranopia':
        simulated = deuteranopia(rgb)
        break
      case 'tritanopia':
        simulated = tritanopia(rgb)
        break
      case 'achromatopsia':
        simulated = achromatopsia(rgb)
        break
    }

    return rgbToHex(simulated)
  }

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null
  }

  const rgbToHex = (rgb: { r: number; g: number; b: number }) => {
    return (
      '#' +
      [rgb.r, rgb.g, rgb.b]
        .map((x) => {
          const hex = x.toString(16)
          return hex.length === 1 ? '0' + hex : hex
        })
        .join('')
        .toUpperCase()
    )
  }

  const protanopia = (rgb: { r: number; g: number; b: number }) => {
    const { r, g, b } = rgb
    return {
      r: Math.min(255, Math.round(0.567 * r + 0.433 * g)),
      g: Math.min(255, Math.round(0.558 * r + 0.442 * g)),
      b: Math.min(255, Math.round(0.0 * r + 0.242 * b)),
    }
  }

  const deuteranopia = (rgb: { r: number; g: number; b: number }) => {
    const { r, g, b } = rgb
    return {
      r: Math.min(255, Math.round(0.625 * r + 0.375 * g)),
      g: Math.min(255, Math.round(0.7 * r + 0.3 * g)),
      b: Math.min(255, Math.round(0.0 * r + 0.3 * b)),
    }
  }

  const tritanopia = (rgb: { r: number; g: number; b: number }) => {
    const { r, g, b } = rgb
    return {
      r: Math.min(255, Math.round(0.95 * r + 0.05 * b)),
      g: Math.min(255, Math.round(0.433 * g + 0.567 * b)),
      b: Math.min(255, Math.round(0.475 * g + 0.525 * b)),
    }
  }

  const achromatopsia = (rgb: { r: number; g: number; b: number }) => {
    const { r, g, b } = rgb
    const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b)
    return { r: gray, g: gray, b: gray }
  }

  const simulated = simulate(selectedColor, blindnessType)

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Color Blind Simulator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Select Color:
          <input
            type="color"
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            style={{ marginLeft: '10px', cursor: 'pointer' }}
          />
          <span style={{ marginLeft: '10px' }}>{selectedColor}</span>
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Blindness Type:
          <select
            value={blindnessType}
            onChange={(e) => setBlindnessType(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          >
            <option value="normal">Normal Vision</option>
            <option value="protanopia">Protanopia (Red-Blind)</option>
            <option value="deuteranopia">Deuteranopia (Green-Blind)</option>
            <option value="tritanopia">Tritanopia (Blue-Blind)</option>
            <option value="achromatopsia">Achromatopsia (Color Blind)</option>
          </select>
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div style={{ textAlign: 'center' }}>
          <p>
            <strong>Original</strong>
          </p>
          <div
            style={{
              width: '100%',
              height: '200px',
              backgroundColor: selectedColor,
              borderRadius: '4px',
            }}
          />
        </div>
        <div style={{ textAlign: 'center' }}>
          <p>
            <strong>Simulated ({blindnessType})</strong>
          </p>
          <div
            style={{
              width: '100%',
              height: '200px',
              backgroundColor: simulated,
              borderRadius: '4px',
            }}
          />
        </div>
      </div>

      <p style={{ fontSize: '14px', color: '#666' }}>
        Simulated color: <code>{simulated}</code>
      </p>
    </div>
  )
}
