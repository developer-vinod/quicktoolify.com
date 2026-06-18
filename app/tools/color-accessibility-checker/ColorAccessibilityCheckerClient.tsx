'use client';

import { useState } from 'react';

export default function ColorAccessibilityCheckerClient() {
  const [color1, setColor1] = useState('#3b82f6');
  const [color2, setColor2] = useState('#ffffff');
  const [result, setResult] = useState<any>(null);

  const calculateContrast = () => {
    const getLuminance = (hex: string) => {
      const rgb = parseInt(hex.slice(1), 16);
      const r = (rgb >> 16) & 255;
      const g = (rgb >> 8) & 255;
      const b = rgb & 255;

      const [rs, gs, bs] = [r, g, b].map((x) => {
        x = x / 255;
        return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
      });

      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    };

    const l1 = getLuminance(color1);
    const l2 = getLuminance(color2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    const contrast = (lighter + 0.05) / (darker + 0.05);

    return contrast;
  };

  const checkAccessibility = () => {
    const contrast = calculateContrast();
    
    const checks = {
      aa_normal: contrast >= 4.5,
      aa_large: contrast >= 3,
      aaa_normal: contrast >= 7,
      aaa_large: contrast >= 4.5,
    };

    setResult({
      contrast: contrast.toFixed(2),
      ...checks,
    });
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Foreground Color</h2>
          <input
            type="color"
            value={color1}
            onChange={(e) => setColor1(e.target.value)}
            style={{ width: '100%', height: '60px', cursor: 'pointer', borderRadius: '6px' }}
          />
          <input
            type="text"
            value={color1}
            onChange={(e) => setColor1(e.target.value)}
            className="jf-input"
            style={{ marginTop: '8px' }}
          />
        </div>

        <div className="jf-section">
          <h2>Background Color</h2>
          <input
            type="color"
            value={color2}
            onChange={(e) => setColor2(e.target.value)}
            style={{ width: '100%', height: '60px', cursor: 'pointer', borderRadius: '6px' }}
          />
          <input
            type="text"
            value={color2}
            onChange={(e) => setColor2(e.target.value)}
            className="jf-input"
            style={{ marginTop: '8px' }}
          />
        </div>

        <button onClick={checkAccessibility} className="jf-btn jf-btn-primary">
          ♿ Check WCAG Compliance
        </button>

        {result && (
          <div className="jf-result">
            <h3>✅ Accessibility Results</h3>
            
            <div style={{ padding: '15px', backgroundColor: color2, borderRadius: '8px', marginTop: '15px', marginBottom: '15px' }}>
              <p style={{ color: color1, fontSize: '16px', margin: 0 }}>
                Sample text on background
              </p>
            </div>

            <p style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>
              Contrast Ratio: <span style={{ color: '#ec4899' }}>{result.contrast}:1</span>
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ padding: '10px', backgroundColor: result.aa_normal ? '#d1fae5' : '#fee2e2', borderRadius: '6px', border: `2px solid ${result.aa_normal ? '#10b981' : '#ef4444'}` }}>
                <p style={{ margin: 0, fontWeight: 'bold' }}>
                  {result.aa_normal ? '✅' : '❌'} WCAG AA (Normal text)
                </p>
                <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>Requires 4.5:1</p>
              </div>
              <div style={{ padding: '10px', backgroundColor: result.aa_large ? '#d1fae5' : '#fee2e2', borderRadius: '6px', border: `2px solid ${result.aa_large ? '#10b981' : '#ef4444'}` }}>
                <p style={{ margin: 0, fontWeight: 'bold' }}>
                  {result.aa_large ? '✅' : '❌'} WCAG AA (Large text)
                </p>
                <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>Requires 3:1</p>
              </div>
              <div style={{ padding: '10px', backgroundColor: result.aaa_normal ? '#d1fae5' : '#fee2e2', borderRadius: '6px', border: `2px solid ${result.aaa_normal ? '#10b981' : '#ef4444'}` }}>
                <p style={{ margin: 0, fontWeight: 'bold' }}>
                  {result.aaa_normal ? '✅' : '❌'} WCAG AAA (Normal text)
                </p>
                <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>Requires 7:1</p>
              </div>
              <div style={{ padding: '10px', backgroundColor: result.aaa_large ? '#d1fae5' : '#fee2e2', borderRadius: '6px', border: `2px solid ${result.aaa_large ? '#10b981' : '#ef4444'}` }}>
                <p style={{ margin: 0, fontWeight: 'bold' }}>
                  {result.aaa_large ? '✅' : '❌'} WCAG AAA (Large text)
                </p>
                <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>Requires 4.5:1</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
