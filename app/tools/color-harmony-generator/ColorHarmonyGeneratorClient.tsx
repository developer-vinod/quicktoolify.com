'use client';

import { useState } from 'react';

export default function ColorHarmonyGeneratorClient() {
  const [baseColor, setBaseColor] = useState('#3b82f6');
  const [harmonyType, setHarmonyType] = useState('complementary');

  const hexToHsv = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    let h = 0;
    if (delta !== 0) {
      if (max === r) h = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / delta + 2) / 6;
      else h = ((r - g) / delta + 4) / 6;
    }
    const s = max === 0 ? 0 : delta / max;
    const v = max;
    return { h: h * 360, s: s * 100, v: v * 100 };
  };

  const hsvToHex = (h: number, s: number, v: number) => {
    s /= 100;
    v /= 100;
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;
    if (h >= 0 && h < 60) [r, g, b] = [c, x, 0];
    else if (h >= 60 && h < 120) [r, g, b] = [x, c, 0];
    else if (h >= 120 && h < 180) [r, g, b] = [0, c, x];
    else if (h >= 180 && h < 240) [r, g, b] = [0, x, c];
    else if (h >= 240 && h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    const toHex = (n: number) => Math.round((n + m) * 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  const generateHarmony = () => {
    const { h, s, v } = hexToHsv(baseColor);
    const colors = [baseColor];

    if (harmonyType === 'complementary') {
      colors.push(hsvToHex((h + 180) % 360, s, v));
    } else if (harmonyType === 'analogous') {
      colors.push(hsvToHex((h + 30) % 360, s, v));
      colors.push(hsvToHex((h - 30 + 360) % 360, s, v));
    } else if (harmonyType === 'triadic') {
      colors.push(hsvToHex((h + 120) % 360, s, v));
      colors.push(hsvToHex((h + 240) % 360, s, v));
    } else if (harmonyType === 'tetradic') {
      colors.push(hsvToHex((h + 90) % 360, s, v));
      colors.push(hsvToHex((h + 180) % 360, s, v));
      colors.push(hsvToHex((h + 270) % 360, s, v));
    }
    return colors;
  };

  const harmony = generateHarmony();

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Base Color</h2>
          <div className="jf-input-group">
            <label>Hex Color</label>
            <input
              type="text"
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
              placeholder="#3b82f6"
              className="jf-input"
            />
          </div>
          <input
            type="color"
            value={baseColor}
            onChange={(e) => setBaseColor(e.target.value)}
            style={{ width: '100%', height: '60px', cursor: 'pointer', borderRadius: '6px' }}
          />
        </div>

        <div className="jf-section">
          <h2>Harmony Type</h2>
          <select value={harmonyType} onChange={(e) => setHarmonyType(e.target.value)} className="jf-input">
            <option value="complementary">Complementary (High Contrast)</option>
            <option value="analogous">Analogous (Harmonious)</option>
            <option value="triadic">Triadic (Balanced)</option>
            <option value="tetradic">Tetradic (Rich)</option>
          </select>
        </div>

        <div className="jf-section">
          <h2>Color Palette</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {harmony.map((color, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    backgroundColor: color,
                    width: '80px',
                    height: '60px',
                    borderRadius: '6px',
                    border: '2px solid #ddd',
                  }}
                />
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: 'bold' }}>{idx === 0 ? 'Base' : `Color ${idx}`}</p>
                  <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>{color.toUpperCase()}</p>
                </div>
                <button
                  onClick={() => navigator.clipboard.writeText(color)}
                  className="jf-btn"
                  style={{ padding: '6px 12px', fontSize: '12px' }}
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
