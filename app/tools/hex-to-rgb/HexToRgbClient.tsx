'use client';
import { useState } from 'react';

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return { r, g, b };
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return { r, g, b };
  }
  return null;
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

const PRESETS = [
  '#FF0000','#FF6B00','#FFD700','#00C851','#007BFF',
  '#6F42C1','#E91E63','#00BCD4','#795548','#607D8B',
  '#000000','#FFFFFF','#F8F9FA','#343A40','#6C757D',
];

export default function HexToRgbClient() {
  const [hex, setHex] = useState('#4f46e5');
  const [copied, setCopied] = useState('');

  const result = hexToRgb(hex);
  const hsl = result ? rgbToHsl(result.r, result.g, result.b) : null;
  const isValid = result !== null;

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  };

  const formats = result && hsl ? [
    { label: 'RGB', value: `rgb(${result.r}, ${result.g}, ${result.b})`, key: 'rgb' },
    { label: 'RGB Values', value: `${result.r}, ${result.g}, ${result.b}`, key: 'rgb-raw' },
    { label: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, key: 'hsl' },
    { label: 'HSL Values', value: `${hsl.h}°, ${hsl.s}%, ${hsl.l}%`, key: 'hsl-raw' },
    { label: 'HEX (normalized)', value: `#${hex.replace('#','').toUpperCase()}`, key: 'hex' },
  ] : [];

  return (
    <div className="clr-wrap">
      {/* Input + Preview */}
      <div className="clr-input-row">
        <div className="clr-preview-box">
          <div className="clr-swatch" style={{ background: isValid ? hex : '#e2e8f0' }} />
          <input type="color" value={isValid ? hex : '#e2e8f0'} onChange={e => setHex(e.target.value)} className="clr-color-input" aria-label="Color picker" title="Pick a color" />
        </div>
        <div className="clr-hex-input-wrap">
          <label className="clr-field-label">HEX Color Code</label>
          <input
            type="text"
            value={hex}
            onChange={e => setHex(e.target.value)}
            placeholder="#4f46e5 or 4f46e5"
            className={`clr-hex-input ${!isValid && hex.length > 0 ? 'clr-invalid' : ''}`}
            maxLength={7}
            aria-label="Hex color input"
          />
          {!isValid && hex.replace('#','').length > 0 && (
            <span className="clr-error">Invalid hex color</span>
          )}
        </div>
      </div>

      {/* Presets */}
      <div className="clr-presets">
        <span className="clr-presets-label">Quick Colors:</span>
        {PRESETS.map(c => (
          <button key={c} onClick={() => setHex(c)} className="clr-preset" style={{ background: c, border: hex === c ? '2.5px solid #4f46e5' : '1px solid #e2e8f0' }} title={c} aria-label={`Select color ${c}`} />
        ))}
      </div>

      {/* Results */}
      {result && hsl && (
        <div className="clr-results">
          {formats.map(f => (
            <div key={f.key} className="clr-result-row">
              <span className="clr-result-label">{f.label}</span>
              <code className="clr-result-value">{f.value}</code>
              <button onClick={() => copy(f.value, f.key)} className="clr-copy-btn">
                {copied === f.key ? '✓' : 'Copy'}
              </button>
            </div>
          ))}

          {/* Color info */}
          <div className="clr-info-bar">
            <span>R: <strong>{result.r}</strong></span>
            <span>G: <strong>{result.g}</strong></span>
            <span>B: <strong>{result.b}</strong></span>
            <span>H: <strong>{hsl.h}°</strong></span>
            <span>S: <strong>{hsl.s}%</strong></span>
            <span>L: <strong>{hsl.l}%</strong></span>
          </div>
        </div>
      )}
    </div>
  );
}
