'use client'

import { useState } from 'react'

export default function ColorAccessibilityCheckerClient() {
  const [foreground, setForeground] = useState('#000000')
  const [background, setBackground] = useState('#FFFFFF')
  const [contrast, setContrast] = useState(21)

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

  const getLuminance = (rgb: { r: number; g: number; b: number }) => {
    const { r, g, b } = rgb
    const [rs, gs, bs] = [r, g, b].map((x) => {
      x = x / 255
      return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
  }

  const calculateContrast = () => {
    const fgRgb = hexToRgb(foreground)
    const bgRgb = hexToRgb(background)
    const fgLum = getLuminance(fgRgb)
    const bgLum = getLuminance(bgRgb)
    const lighter = Math.max(fgLum, bgLum)
    const darker = Math.min(fgLum, bgLum)
    const ratioValue = (lighter + 0.05) / (darker + 0.05)
    setContrast(Number(ratioValue.toFixed(2)))
  }

  const handleForegroundChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForeground(e.target.value)
  }

  const handleBackgroundChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBackground(e.target.value)
  }

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Color Accessibility Checker</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <label>
          Foreground Color:
          <input
            type="color"
            value={foreground}
            onChange={handleForegroundChange}
            style={{ marginLeft: '10px' }}
          />
          <span style={{ marginLeft: '10px' }}>{foreground}</span>
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label>
          Background Color:
          <input
            type="color"
            value={background}
            onChange={handleBackgroundChange}
            style={{ marginLeft: '10px' }}
          />
          <span style={{ marginLeft: '10px' }}>{background}</span>
        </label>
      </div>

      <button
        onClick={calculateContrast}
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
        Check Contrast
      </button>

      <div
        style={{
          padding: '20px',
          backgroundColor: background,
          color: foreground,
          borderRadius: '4px',
          marginBottom: '20px',
          minHeight: '100px',
          fontSize: '18px',
        }}
      >
        Preview: This is how your text will look
      </div>

      <div style={{ padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
        <p>
          <strong>Contrast Ratio:</strong> {contrast}:1
        </p>
        <p>
          <strong>WCAG AA:</strong> {contrast >= 4.5 ? '✓ Pass' : '✗ Fail'} (requires 4.5:1)
        </p>
        <p>
          <strong>WCAG AAA:</strong> {contrast >= 7 ? '✓ Pass' : '✗ Fail'} (requires 7:1)
        </p>
      </div>
    </div>
  )
}
