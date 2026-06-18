'use client';

import { useState } from 'react';

export default function ColorThesaurusClient() {
  const [hexColor, setHexColor] = useState('#3b82f6');
  const [result, setResult] = useState<any>(null);

  const colorSimilarities: Record<string, string[]> = {
    '#3b82f6': ['#1e3a8a', '#60a5fa', '#bfdbfe', '#0369a1', '#0284c7'],
    '#ec4899': ['#be185d', '#f472b6', '#fbcfe8', '#be123c', '#ec4899'],
    '#8b5cf6': ['#4c1d95', '#c4b5fd', '#ede9fe', '#7c3aed', '#a855f7'],
    '#ef4444': ['#7f1d1d', '#fca5a5', '#fee2e2', '#dc2626', '#b91c1c'],
    '#10b981': ['#064e3b', '#6ee7b7', '#d1fae5', '#059669', '#047857'],
    '#f59e0b': ['#78350f', '#fcd34d', '#fef3c7', '#d97706', '#b45309'],
  };

  const findSimilarColors = (hex: string) => {
    const upperHex = hex.toUpperCase();
    
    if (colorSimilarities[upperHex]) {
      return {
        base: upperHex,
        similar: colorSimilarities[upperHex],
        tint: 'Use lighter variations for subtle designs',
        shade: 'Use darker variations for emphasis',
      };
    }

    return {
      base: upperHex,
      similar: ['#1a1a1a', '#333333', '#666666', '#999999', '#cccccc'],
      tint: 'Generate tints for lighter variations',
      shade: 'Generate shades for darker variations',
    };
  };

  const handleAnalyze = () => {
    const similar = findSimilarColors(hexColor);
    setResult(similar);
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Select Color</h2>
          <input
            type="color"
            value={hexColor}
            onChange={(e) => setHexColor(e.target.value)}
            style={{ width: '100%', height: '80px', cursor: 'pointer', borderRadius: '6px' }}
          />
          <input
            type="text"
            value={hexColor}
            onChange={(e) => setHexColor(e.target.value)}
            className="jf-input"
            style={{ marginTop: '10px' }}
          />
        </div>

        <button onClick={handleAnalyze} className="jf-btn jf-btn-primary">
          🎨 Find Similar Colors
        </button>

        {result && (
          <div className="jf-result">
            <h3>✅ Similar Colors Found</h3>
            
            <div style={{ marginTop: '15px' }}>
              <p style={{ marginBottom: '10px', fontWeight: 'bold' }}>Color Family:</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {[result.base, ...result.similar].map((color, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      navigator.clipboard.writeText(color);
                      alert(`Copied ${color}`);
                    }}
                    style={{
                      backgroundColor: color,
                      width: '60px',
                      height: '60px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      border: idx === 0 ? '3px solid #000' : '2px solid #ddd',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'center',
                      paddingBottom: '4px',
                      color: '#fff',
                      fontSize: '10px',
                      fontWeight: 'bold',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
                    }}
                    title={`Click to copy ${color}`}
                  >
                    {idx === 0 && '★'}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <div style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '6px', marginBottom: '10px', border: '1px solid #86efac' }}>
                <p style={{ margin: 0, fontSize: '13px', color: '#166534' }}>💡 {result.tint}</p>
              </div>
              <div style={{ backgroundColor: '#fef3c7', padding: '12px', borderRadius: '6px', border: '1px solid #fde047' }}>
                <p style={{ margin: 0, fontSize: '13px', color: '#713f12' }}>💡 {result.shade}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
