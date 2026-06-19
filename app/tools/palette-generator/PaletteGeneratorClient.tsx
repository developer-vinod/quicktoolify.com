'use client';
import { useState } from 'react';

interface Color {
  hex: string;
  rgb: string;
  locked: boolean;
}

export default function PaletteGeneratorClient() {
  const [colors, setColors] = useState<Color[]>([
    { hex: '#FF6B6B', rgb: 'rgb(255, 107, 107)', locked: false },
    { hex: '#4ECDC4', rgb: 'rgb(78, 205, 196)', locked: false },
    { hex: '#45B7D1', rgb: 'rgb(69, 183, 209)', locked: false },
    { hex: '#FFA502', rgb: 'rgb(255, 165, 2)', locked: false },
    { hex: '#96CEB4', rgb: 'rgb(150, 206, 180)', locked: false },
  ]);
  const [copied, setCopied] = useState('');

  const generateColor = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
  };

  const handleGenerate = () => {
    setColors(
      colors.map(c => 
        c.locked ? c : { hex: generateColor(), rgb: '', locked: false }
      )
    );
  };

  const handleToggleLock = (index: number) => {
    setColors(
      colors.map((c, i) =>
        i === index ? { ...c, locked: !c.locked } : c
      )
    );
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleExportCSS = () => {
    const css = colors
      .map((c, i) => `--color-${i + 1}: ${c.hex};`)
      .join('\n');
    navigator.clipboard.writeText(`:root {\n  ${css}\n}`);
    alert('CSS copied to clipboard!');
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginBottom: '16px' }}>
          {colors.map((color, index) => (
            <div
              key={index}
              style={{
                borderRadius: '8px',
                overflow: 'hidden',
                border: color.locked ? '2px solid #3b82f6' : '2px solid #e5e7eb',
              }}
            >
              <div
                style={{
                  backgroundColor: color.hex,
                  height: '100px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
                onClick={() => handleCopy(color.hex)}
              >
                {copied === color.hex ? '✓' : color.hex}
              </div>
              <div style={{ padding: '8px', backgroundColor: '#f9fafb', fontSize: '11px' }}>
                <div style={{ marginBottom: '6px', color: '#64748b' }}>{color.hex}</div>
                <button
                  onClick={() => handleToggleLock(index)}
                  style={{
                    padding: '4px 8px',
                    backgroundColor: color.locked ? '#3b82f6' : '#e5e7eb',
                    color: color.locked ? 'white' : '#1f2937',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '11px',
                    fontWeight: 600,
                  }}
                >
                  {color.locked ? '🔒 Locked' : '🔓 Lock'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button onClick={handleGenerate} className="uploader-btn uploader-btn-primary" style={{ flex: 1 }}>
            🔄 Generate New
          </button>
          <button onClick={handleExportCSS} className="uploader-btn" style={{ flex: 1, backgroundColor: '#10b981', color: 'white', border: 'none' }}>
            💾 Export CSS
          </button>
        </div>

        <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', fontSize: '12px', color: '#64748b' }}>
          <p style={{ margin: '0 0 8px 0', fontWeight: 600 }}>💡 Tips:</p>
          <ul style={{ margin: 0, paddingLeft: '16px' }}>
            <li>Click color to copy hex code</li>
            <li>Lock colors to keep them when regenerating</li>
            <li>Export as CSS custom properties</li>
            <li>Use for web, print, or UI design</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
