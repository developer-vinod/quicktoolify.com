'use client';

import React, { useState } from 'react';

export default function GradientGeneratorClient() {
  const [color1, setColor1] = useState('#FF6B6B');
  const [color2, setColor2] = useState('#4ECDC4');
  const [angle, setAngle] = useState(90);
  const [cssCode, setCssCode] = useState('');

  const generateCSS = () => {
    const css = `background: linear-gradient(${angle}deg, ${color1}, ${color2});`;
    setCssCode(css);
  };

  React.useEffect(() => {
    generateCSS();
  }, [color1, color2, angle]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }} className="jf-wrapper">
      <div style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Color 1:</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="color"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              style={{ flex: 1, padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Color 2:</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="color"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              style={{ width: '60px', height: '40px', cursor: 'pointer' }}
            />
            <input
              type="text"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              style={{ flex: 1, padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Angle: {angle}°</label>
          <input
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
      </div>

      <div style={{
        width: '100%',
        height: '200px',
        background: `linear-gradient(${angle}deg, ${color1}, ${color2})`,
        borderRadius: '8px',
        marginBottom: '20px',
        border: '2px solid #ddd'
      }}></div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>CSS Code:</label>
        <textarea
          value={cssCode}
          readOnly
          style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontFamily: 'monospace',
            minHeight: '60px',
            backgroundColor: '#f5f5f5'
          }}
        />
      </div>

      <button
        onClick={() => {
          navigator.clipboard.writeText(cssCode);
          alert('CSS copied to clipboard!');
        }}
        style={{
          padding: '10px 20px',
          backgroundColor: '#4ECDC4',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        Copy CSS Code
      </button>
    </div>
  );
}
