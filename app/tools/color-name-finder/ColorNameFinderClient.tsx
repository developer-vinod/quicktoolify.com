'use client';

import { useState } from 'react';

export default function ColorNameFinderClient() {
  const [hexColor, setHexColor] = useState('#3b82f6');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const commonColors: Record<string, string> = {
    '#FF0000': 'Red',
    '#00FF00': 'Lime Green',
    '#0000FF': 'Blue',
    '#FFFF00': 'Yellow',
    '#FF00FF': 'Magenta',
    '#00FFFF': 'Cyan',
    '#FFFFFF': 'White',
    '#000000': 'Black',
    '#808080': 'Gray',
    '#C0C0C0': 'Silver',
    '#800000': 'Maroon',
    '#808000': 'Olive',
    '#008000': 'Green',
    '#800080': 'Purple',
    '#008080': 'Teal',
    '#000080': 'Navy',
    '#FFA500': 'Orange',
    '#A52A2A': 'Brown',
    '#FFB6C1': 'Light Pink',
    '#3b82f6': 'Sky Blue',
    '#ec4899': 'Pink',
    '#8b5cf6': 'Violet',
  };

  const findColorName = (hex: string) => {
    const upperHex = hex.toUpperCase();
    if (commonColors[upperHex]) {
      return { name: commonColors[upperHex], exact: true };
    }

    let closest = Object.keys(commonColors)[0];
    let minDist = Infinity;

    const hexToRgb = (h: string) => {
      const r = parseInt(h.slice(1, 3), 16);
      const g = parseInt(h.slice(3, 5), 16);
      const b = parseInt(h.slice(5, 7), 16);
      return { r, g, b };
    };

    const dist = (c1: any, c2: any) => {
      return Math.sqrt((c1.r - c2.r) ** 2 + (c1.g - c2.g) ** 2 + (c1.b - c2.b) ** 2);
    };

    const colorRgb = hexToRgb(upperHex);
    for (const key of Object.keys(commonColors)) {
      const keyRgb = hexToRgb(key);
      const d = dist(colorRgb, keyRgb);
      if (d < minDist) {
        minDist = d;
        closest = key;
      }
    }

    return {
      name: commonColors[closest],
      exact: false,
      similarity: ((255 - minDist) / 255 * 100).toFixed(1),
    };
  };

  const handleFind = () => {
    setLoading(true);
    setTimeout(() => {
      const colorData = findColorName(hexColor);
      setResult(colorData);
      setLoading(false);
    }, 300);
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Color Input</h2>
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
            placeholder="#000000"
          />
        </div>

        <button onClick={handleFind} disabled={loading} className="jf-btn jf-btn-primary">
          {loading ? 'Searching...' : '🔍 Find Color Name'}
        </button>

        {result && (
          <div className="jf-result">
            <h3>✅ Color Name Found</h3>
            <div style={{ backgroundColor: hexColor, width: '100%', height: '100px', borderRadius: '8px', marginTop: '15px', marginBottom: '15px' }} />
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>{result.name}</p>
            {!result.exact && (
              <p style={{ fontSize: '13px', color: '#666', marginTop: '5px' }}>
                Similarity: {result.similarity}% (closest match)
              </p>
            )}
            <p style={{ fontSize: '13px', color: '#666', marginTop: '8px' }}>Hex: {hexColor.toUpperCase()}</p>
          </div>
        )}
      </div>
    </div>
  );
}
