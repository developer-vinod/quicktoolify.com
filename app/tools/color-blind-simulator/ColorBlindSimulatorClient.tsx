'use client';

import { useState } from 'react';

export default function ColorBlindSimulatorClient() {
  const [hexColor, setHexColor] = useState('#3b82f6');
  const [simulationType, setSimulationType] = useState('deuteranopia');

  const getSimulatedColor = (hex: string, type: string): string => {
    const rgb = parseInt(hex.slice(1), 16);
    const r = (rgb >> 16) & 255;
    const g = (rgb >> 8) & 255;
    const b = rgb & 255;

    // Simplified color blindness simulation algorithms
    let sr = r, sg = g, sb = b;
    
    if (type === 'protanopia') {
      sr = r * 0.567 + g * 0.433;
      sg = r * 0.558 + g * 0.442;
      sb = b * 0.242;
    } else if (type === 'deuteranopia') {
      sr = r * 0.625 + b * 0.375;
      sg = r * 0.7 + g * 0.3;
      sb = g * 0.3 + b * 0.7;
    } else if (type === 'tritanopia') {
      sr = r * 0.95 + g * 0.05;
      sg = r * 0.433 + g * 0.567;
      sb = g * 0.475 + b * 0.525;
    } else if (type === 'achromatopsia') {
      const gray = r * 0.299 + g * 0.587 + b * 0.114;
      sr = sg = sb = gray;
    }

    sr = Math.round(Math.max(0, Math.min(255, sr)));
    sg = Math.round(Math.max(0, Math.min(255, sg)));
    sb = Math.round(Math.max(0, Math.min(255, sb)));

    return `#${((sr << 16) | (sg << 8) | sb).toString(16).padStart(6, '0')}`;
  };

  const simulatedColor = getSimulatedColor(hexColor, simulationType);

  const typeLabel = {
    protanopia: 'Red-Blind (Protanopia)',
    deuteranopia: 'Green-Blind (Deuteranopia)',
    tritanopia: 'Blue-Blind (Tritanopia)',
    achromatopsia: 'Total Color Blindness',
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Test Color</h2>
          <div className="jf-input-group">
            <label>Hex Color</label>
            <input
              type="text"
              value={hexColor}
              onChange={(e) => setHexColor(e.target.value)}
              placeholder="#3b82f6"
              className="jf-input"
            />
          </div>
          <input
            type="color"
            value={hexColor}
            onChange={(e) => setHexColor(e.target.value)}
            style={{ width: '100%', height: '60px', cursor: 'pointer', borderRadius: '6px' }}
          />
        </div>

        <div className="jf-section">
          <h2>Color Blindness Type</h2>
          <select value={simulationType} onChange={(e) => setSimulationType(e.target.value)} className="jf-input">
            <option value="deuteranopia">Green-Blind (Deuteranopia) - 1% of males</option>
            <option value="protanopia">Red-Blind (Protanopia) - 1% of males</option>
            <option value="tritanopia">Blue-Blind (Tritanopia) - 0.001%</option>
            <option value="achromatopsia">Total Color Blindness (Achromatopsia) - Rare</option>
          </select>
        </div>

        <div className="jf-section">
          <h2>Preview</h2>
          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ flex: 1 }}>
              <p style={{ marginBottom: '10px', fontWeight: 'bold' }}>Original Color</p>
              <div
                style={{
                  backgroundColor: hexColor,
                  width: '100%',
                  height: '80px',
                  borderRadius: '8px',
                  border: '2px solid #ddd',
                }}
              />
              <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>{hexColor}</p>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ marginBottom: '10px', fontWeight: 'bold' }}>
                {typeLabel[simulationType as keyof typeof typeLabel]}
              </p>
              <div
                style={{
                  backgroundColor: simulatedColor,
                  width: '100%',
                  height: '80px',
                  borderRadius: '8px',
                  border: '2px solid #ddd',
                }}
              />
              <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>{simulatedColor}</p>
            </div>
          </div>
        </div>

        <div className="jf-section" style={{ backgroundColor: '#f0fdf4', border: '1px solid #86efac', borderRadius: '8px', padding: '15px' }}>
          <p style={{ margin: 0, fontSize: '14px', color: '#166534' }}>
            💡 <strong>Tip:</strong> Use this tool to test if your website is accessible to people with color blindness. 
            Ensure important information isn't conveyed by color alone.
          </p>
        </div>
      </div>
    </div>
  );
}
