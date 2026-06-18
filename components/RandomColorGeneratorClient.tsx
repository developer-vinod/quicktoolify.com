'use client';

import { useState } from 'react';

export default function RandomColorGeneratorClient() {
  const [colors, setColors] = useState<string[]>([]);
  const [count, setCount] = useState(5);

  const generateColors = () => {
    const newColors = Array.from({ length: parseInt(count.toString()) }, () => {
      const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
      return randomColor.toUpperCase();
    });
    setColors(newColors);
  };

  const copyToClipboard = (color: string) => {
    navigator.clipboard.writeText(color);
    alert(`Copied: ${color}`);
  };

  const downloadAsCSS = () => {
    if (colors.length === 0) return;
    const css = colors.map((c, i) => `--color-${i + 1}: ${c};`).join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([css], { type: 'text/plain' }));
    link.download = 'colors.css';
    link.click();
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Number of Colors:
        </label>
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(Math.min(50, Math.max(1, parseInt(e.target.value) || 1)))}
          min="1"
          max="50"
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      </div>

      <button
        onClick={generateColors}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: '#6b21a8',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold',
          marginBottom: '20px',
        }}
      >
        Generate Colors
      </button>

      {colors.length > 0 && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px', marginBottom: '20px' }}>
            {colors.map((color, index) => (
              <div key={index} style={{ border: '1px solid #ddd', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                  style={{
                    backgroundColor: color,
                    height: '80px',
                    cursor: 'pointer',
                    transition: 'opacity 0.2s',
                  }}
                  onClick={() => copyToClipboard(color)}
                  title="Click to copy"
                />
                <div style={{ padding: '8px', fontSize: '12px', textAlign: 'center', backgroundColor: '#f5f5f5' }}>
                  {color}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={downloadAsCSS}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#16a34a',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Download as CSS
          </button>
        </>
      )}
    </div>
  );
}
