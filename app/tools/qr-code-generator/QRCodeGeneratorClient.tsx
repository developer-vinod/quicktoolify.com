'use client';

import { useState } from 'react';

export default function QRCodeGeneratorClient() {
  const [text, setText] = useState('https://quicktoolify.com');
  const [size, setSize] = useState('300');
  const [errorCorrection, setErrorCorrection] = useState('M');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!text) {
      alert('Please enter text or URL');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/qr-code-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          size: parseInt(size),
          errorCorrection,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert('QR code generation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>QR Code Content</h2>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="jf-input"
            placeholder="Enter URL or text"
            style={{ height: '80px', resize: 'none' }}
          />
          <p style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
            Max characters: {text.length}/2953
          </p>
        </div>

        <div className="jf-section">
          <h2>Settings</h2>
          <div className="jf-input-group">
            <label>Size (pixels)</label>
            <select value={size} onChange={(e) => setSize(e.target.value)} className="jf-input">
              <option value="150">Small (150px)</option>
              <option value="300">Medium (300px)</option>
              <option value="500">Large (500px)</option>
              <option value="800">Extra Large (800px)</option>
            </select>
          </div>
          <div className="jf-input-group">
            <label>Error Correction</label>
            <select value={errorCorrection} onChange={(e) => setErrorCorrection(e.target.value)} className="jf-input">
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%)</option>
            </select>
          </div>
        </div>

        <button onClick={handleGenerate} disabled={loading || !text} className="jf-btn jf-btn-primary">
          {loading ? 'Generating...' : '🔲 Generate QR Code'}
        </button>

        {result && (
          <div className="jf-result">
            <h3>✅ QR Code Generated!</h3>
            <div style={{ textAlign: 'center', marginTop: '15px', marginBottom: '15px' }}>
              <img src={result.qrCodeUrl} alt="QR Code" style={{ maxWidth: '80%', border: '2px solid #ddd', borderRadius: '8px' }} />
            </div>
            <p style={{ fontSize: '13px', color: '#666', textAlign: 'center' }}>
              Scan with any smartphone camera
            </p>
            <a href={result.downloadUrl} download="qr-code.png" className="jf-btn jf-btn-success">
              📥 Download QR Code
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
