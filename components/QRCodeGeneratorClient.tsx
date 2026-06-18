'use client';

import React, { useState } from 'react';

export default function QRCodeGeneratorClient() {
  const [data, setData] = useState('https://example.com');
  const [size, setSize] = useState(200);
  const [errorCorrection, setErrorCorrection] = useState('M');
  const [format, setFormat] = useState('png');

  const generateQRCode = () => {
    const encodedData = encodeURIComponent(data);
    if (format === 'svg') {
      const qrcodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedData}&format=svg`;
      const a = document.createElement('a');
      a.href = qrcodeUrl;
      a.download = 'qrcode.svg';
      a.click();
    } else {
      const qrcodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedData}`;
      const a = document.createElement('a');
      a.href = qrcodeUrl;
      a.download = 'qrcode.png';
      a.click();
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }} className="jf-wrapper">
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
          Data to Encode:
        </label>
        <textarea
          value={data}
          onChange={(e) => setData(e.target.value)}
          placeholder="Enter URL, text, or contact info..."
          style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontFamily: 'monospace',
            minHeight: '80px',
            fontSize: '14px'
          }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Size ({size}px):</label>
          <input
            type="range"
            min="50"
            max="500"
            value={size}
            onChange={(e) => setSize(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Error Correction:</label>
          <select
            value={errorCorrection}
            onChange={(e) => setErrorCorrection(e.target.value)}
            style={{
              padding: '8px 12px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px',
              width: '100%'
            }}
          >
            <option value="L">L (7%)</option>
            <option value="M">M (15%)</option>
            <option value="Q">Q (25%)</option>
            <option value="H">H (30%)</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Download Format:</label>
        <div style={{ display: 'flex', gap: '10px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <input
              type="radio"
              name="format"
              value="png"
              checked={format === 'png'}
              onChange={(e) => setFormat(e.target.value)}
            />
            PNG
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <input
              type="radio"
              name="format"
              value="svg"
              checked={format === 'svg'}
              onChange={(e) => setFormat(e.target.value)}
            />
            SVG
          </label>
        </div>
      </div>

      <div style={{
        border: '2px solid #ddd',
        borderRadius: '8px',
        padding: '20px',
        textAlign: 'center',
        marginBottom: '20px',
        backgroundColor: '#f5f5f5'
      }}>
        <img
          src={`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}`}
          alt="QR Code"
          style={{ maxWidth: '100%', maxHeight: '300px' }}
        />
      </div>

      <button
        onClick={generateQRCode}
        style={{
          padding: '12px 24px',
          backgroundColor: '#4ECDC4',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold'
        }}
      >
        Download QR Code
      </button>
    </div>
  );
}
