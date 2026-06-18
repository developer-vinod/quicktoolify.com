'use client';

import { useState } from 'react';

export default function GradientGeneratorClient() {
  const [color1, setColor1] = useState('#3b82f6');
  const [color2, setColor2] = useState('#ec4899');
  const [direction, setDirection] = useState('to right');
  const [stops, setStops] = useState('0% 100%');

  const gradientStyle = `linear-gradient(${direction}, ${color1}, ${color2})`;
  const cssCode = `background: linear-gradient(${direction}, ${color1}, ${color2});`;
  const imageUrl = `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><defs><linearGradient ${direction}><stop offset="0%" stop-color="${color1}"/><stop offset="100%" stop-color="${color2}"/></linearGradient></defs><rect width="400" height="400" fill="url(%23grad)"/></svg>')`;

  const directions = [
    'to top',
    'to right',
    'to bottom',
    'to left',
    'to top right',
    'to bottom right',
    'to bottom left',
    'to top left',
    '45deg',
    '90deg',
    '135deg',
    '180deg',
  ];

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Gradient Settings</h2>
          <div className="jf-input-group">
            <label>Start Color</label>
            <input
              type="color"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              style={{ width: '100%', height: '50px', cursor: 'pointer', borderRadius: '6px' }}
            />
            <input
              type="text"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              className="jf-input"
              style={{ marginTop: '8px' }}
            />
          </div>

          <div className="jf-input-group">
            <label>End Color</label>
            <input
              type="color"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              style={{ width: '100%', height: '50px', cursor: 'pointer', borderRadius: '6px' }}
            />
            <input
              type="text"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              className="jf-input"
              style={{ marginTop: '8px' }}
            />
          </div>

          <div className="jf-input-group">
            <label>Direction</label>
            <select value={direction} onChange={(e) => setDirection(e.target.value)} className="jf-input">
              {directions.map((dir) => (
                <option key={dir} value={dir}>
                  {dir}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="jf-section">
          <h2>Preview</h2>
          <div
            style={{
              background: gradientStyle,
              width: '100%',
              height: '200px',
              borderRadius: '8px',
              border: '2px solid #e5e7eb',
            }}
          />
        </div>

        <div className="jf-section">
          <h2>CSS Code</h2>
          <div style={{ backgroundColor: '#f3f4f6', padding: '12px', borderRadius: '6px', fontFamily: 'monospace', fontSize: '13px', overflowX: 'auto' }}>
            <code>{cssCode}</code>
          </div>
          <button
            onClick={() => navigator.clipboard.writeText(cssCode)}
            className="jf-btn jf-btn-success"
            style={{ marginTop: '10px' }}
          >
            📋 Copy CSS
          </button>
        </div>
      </div>
    </div>
  );
}
