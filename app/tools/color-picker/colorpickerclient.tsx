"use client"
import React, { useState, useRef, useEffect } from 'react'

export default function ColorPickerClient() {
  const [color, setColor] = useState('#FF6B6B')
  const [hexColor, setHexColor] = useState('#FF6B6B')
  const [rgbColor, setRgbColor] = useState('rgb(255, 107, 107)')
  const [hslColor, setHslColor] = useState('hsl(0, 100%, 71%)')
  const [copied, setCopied] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    updateColorFormats(color)
  }, [color])

  function updateColorFormats(hex: string) {
    setHexColor(hex)
    const rgb = hexToRgb(hex)
    if (rgb) {
      setRgbColor(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`)
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b)
      setHslColor(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`)
    }
  }

  function hexToRgb(hex: string) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null
  }

  function rgbToHsl(r: number, g: number, b: number) {
    r /= 255
    g /= 255
    b /= 255
    const max = Math.max(r, g, b),
      min = Math.min(r, g, b)
    let h = 0,
      s = 0
    const l = (max + min) / 2

    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r:
          h = ((g - b) / d + (g < b ? 6 : 0)) / 6
          break
        case g:
          h = ((b - r) / d + 2) / 6
          break
        case b:
          h = ((r - g) / d + 4) / 6
          break
      }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
  }

  async function useEyedropper() {
    if (!('EyeDropper' in window)) {
      alert('Eyedropper API not supported in your browser.')
      return
    }
    try {
      const eyedropper = new (window as any).EyeDropper()
      const result = await eyedropper.open()
      setColor(result.sRGBHex)
    } catch {
      alert('Eyedropper cancelled.')
    }
  }

  function copyToClipboard(text: string, type: string) {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  function drawPalette() {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    // Main color gradient (left to right: light to dark)
    for (let x = 0; x < width; x++) {
      const hue = Math.round((x / width) * 360)
      ctx.fillStyle = `hsl(${hue}, 100%, 50%)`
      ctx.fillRect(x, 0, 1, height / 2)
    }

    // Brightness gradient (top to bottom)
    for (let y = 0; y < height / 2; y++) {
      const brightness = Math.round(100 - (y / (height / 2)) * 100)
      ctx.fillStyle = `hsl(${Math.round((color.slice(1).length === 6 ? parseInt(color.slice(1), 16) : 0) / (16 * 16 * 16))}, 100%, ${brightness}%)`
      ctx.fillRect(0, y, width, 1)
    }

    // Saturation gradient (bottom half)
    const rgb = hexToRgb(color)
    if (rgb) {
      for (let x = 0; x < width; x++) {
        for (let y = height / 2; y < height; y++) {
          const saturation = Math.round((x / width) * 100)
          const lightness = Math.round(100 - ((y - height / 2) / (height / 2)) * 100)
          const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b)
          ctx.fillStyle = `hsl(${hsl.h}, ${saturation}%, ${lightness}%)`
          ctx.fillRect(x, y, 1, 1)
        }
      }
    }
  }

  useEffect(() => {
    drawPalette()
  }, [color])

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Color Picker Tool</h2>
      <p className="uploader-sub">Pick, view, and convert colors in different formats.</p>

      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 16, flexWrap: 'wrap' }}>
          <div>
            <label>Select Color</label>
            <input
              type="color"
              value={color}
              onChange={e => setColor(e.target.value)}
              style={{ width: 80, height: 50, border: 'none', borderRadius: 8, cursor: 'pointer' }}
            />
          </div>
          <button className="btn" onClick={useEyedropper} style={{ padding: '8px 16px' }}>
            🎯 Eyedropper
          </button>
          <button className="btn" onClick={() => setColor('#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase())} style={{ padding: '8px 16px' }}>
            🎲 Random
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={300}
          height={200}
          style={{
            width: '100%',
            maxWidth: '300px',
            border: '2px solid #ddd',
            borderRadius: '8px',
            cursor: 'crosshair',
            marginBottom: 16,
          }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
        <div style={{ padding: 12, background: '#f0f0f0', borderRadius: 8 }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: 4 }}>HEX</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type="text"
              value={hexColor}
              onChange={e => updateColorFormats(e.target.value)}
              className="j2p-input"
              style={{ flex: 1 }}
            />
            <button
              className="btn"
              onClick={() => copyToClipboard(hexColor, 'hex')}
              style={{ padding: '8px 12px', fontSize: '12px' }}
            >
              {copied === 'hex' ? '✓' : 'Copy'}
            </button>
          </div>
        </div>

        <div style={{ padding: 12, background: '#f0f0f0', borderRadius: 8 }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: 4 }}>RGB</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input type="text" value={rgbColor} disabled className="j2p-input" style={{ flex: 1 }} />
            <button
              className="btn"
              onClick={() => copyToClipboard(rgbColor, 'rgb')}
              style={{ padding: '8px 12px', fontSize: '12px' }}
            >
              {copied === 'rgb' ? '✓' : 'Copy'}
            </button>
          </div>
        </div>

        <div style={{ padding: 12, background: '#f0f0f0', borderRadius: 8 }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', marginBottom: 4 }}>HSL</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input type="text" value={hslColor} disabled className="j2p-input" style={{ flex: 1 }} />
            <button
              className="btn"
              onClick={() => copyToClipboard(hslColor, 'hsl')}
              style={{ padding: '8px 12px', fontSize: '12px' }}
            >
              {copied === 'hsl' ? '✓' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 20, padding: 12, background: '#e8f4f8', borderRadius: 8, fontSize: '12px', color: '#333' }}>
        <p>✓ Pick colors with the color input or eyedropper tool</p>
        <p>✓ View colors in HEX, RGB, and HSL formats</p>
        <p>✓ Copy colors to clipboard instantly</p>
      </div>
    </section>
  )
}
