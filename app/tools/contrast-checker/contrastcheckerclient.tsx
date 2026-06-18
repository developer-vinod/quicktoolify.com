"use client"
import React, { useState, useEffect } from 'react'

export default function ContrastCheckerClient() {
  const [bgColor, setBgColor] = useState('#FFFFFF')
  const [textColor, setTextColor] = useState('#000000')
  const [contrast, setContrast] = useState(21)
  const [level, setLevel] = useState('AAA')

  function hexToRgb(hex: string) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: parseInt(result[1], 16) / 255,
          g: parseInt(result[2], 16) / 255,
          b: parseInt(result[3], 16) / 255,
        }
      : { r: 0, g: 0, b: 0 }
  }

  function getLuminance(rgb: { r: number; g: number; b: number }) {
    const { r, g, b } = rgb
    const [rs, gs, bs] = [r, g, b].map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)))
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
  }

  function calculateContrast(color1: string, color2: string) {
    const rgb1 = hexToRgb(color1)
    const rgb2 = hexToRgb(color2)
    const lum1 = getLuminance(rgb1)
    const lum2 = getLuminance(rgb2)
    const lighter = Math.max(lum1, lum2)
    const darker = Math.min(lum1, lum2)
    const ratio = (lighter + 0.05) / (darker + 0.05)
    return ratio
  }

  useEffect(() => {
    const ratio = calculateContrast(bgColor, textColor)
    setContrast(ratio)

    if (ratio >= 7) setLevel('AAA')
    else if (ratio >= 4.5) setLevel('AA')
    else if (ratio >= 3) setLevel('AA Large')
    else setLevel('Fail')
  }, [bgColor, textColor])

  const contrastColor = contrast >= 7 ? '#10b981' : contrast >= 4.5 ? '#f59e0b' : '#ef4444'

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Color Contrast Checker</h2>
      <p className="uploader-sub">Check WCAG color contrast accessibility compliance instantly.</p>

      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            padding: 40,
            borderRadius: 12,
            backgroundColor: bgColor,
            color: textColor,
            textAlign: 'center',
            marginBottom: 20,
            transition: 'all 0.2s ease',
          }}
        >
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>Preview Text</h3>
          <p style={{ fontSize: '16px', margin: '8px 0 0 0' }}>How your colors look together</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Background Color</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="color"
                value={bgColor}
                onChange={e => setBgColor(e.target.value)}
                style={{ width: 60, height: 45, border: 'none', borderRadius: 8, cursor: 'pointer' }}
              />
              <input
                type="text"
                value={bgColor}
                onChange={e => setBgColor(e.target.value)}
                className="j2p-input"
                style={{ flex: 1 }}
                placeholder="#FFFFFF"
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 'bold' }}>Text Color</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="color"
                value={textColor}
                onChange={e => setTextColor(e.target.value)}
                style={{ width: 60, height: 45, border: 'none', borderRadius: 8, cursor: 'pointer' }}
              />
              <input
                type="text"
                value={textColor}
                onChange={e => setTextColor(e.target.value)}
                className="j2p-input"
                style={{ flex: 1 }}
                placeholder="#000000"
              />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 20 }}>
        <div style={{ padding: 16, background: '#f9f9f9', borderRadius: 8, textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '12px', color: '#666', marginBottom: 8 }}>Contrast Ratio</p>
          <h3 style={{ margin: 0, fontSize: '32px', fontWeight: 'bold', color: contrastColor }}>
            {contrast.toFixed(2)}:1
          </h3>
        </div>

        <div style={{ padding: 16, background: '#f9f9f9', borderRadius: 8, textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '12px', color: '#666', marginBottom: 8 }}>WCAG Level</p>
          <h3
            style={{
              margin: 0,
              fontSize: '24px',
              fontWeight: 'bold',
              color: contrastColor,
            }}
          >
            {level}
          </h3>
        </div>
      </div>

      <div style={{ padding: 16, background: '#e8f4f8', borderRadius: 8, marginBottom: 20 }}>
        <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 'bold' }}>WCAG Requirements:</h4>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: '13px' }}>
          <li>
            <strong>AA (Normal):</strong> Contrast ratio ≥ 4.5:1 (Required for most web content)
          </li>
          <li>
            <strong>AAA (Enhanced):</strong> Contrast ratio ≥ 7:1 (Recommended for text-heavy content)
          </li>
          <li>
            <strong>AA Large:</strong> Contrast ratio ≥ 3:1 (For text larger than 18pt or 14pt bold)
          </li>
        </ul>
      </div>

      <div style={{ padding: 12, background: '#d1fae5', borderRadius: 8, fontSize: '12px', color: '#065f46' }}>
        <p style={{ margin: 0 }}>✓ Instantly check WCAG compliance</p>
        <p style={{ margin: '4px 0 0 0' }}>✓ Helps ensure accessible website design</p>
      </div>
    </section>
  )
}
