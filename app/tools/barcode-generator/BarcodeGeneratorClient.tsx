'use client';

import { useState } from 'react';

export default function BarcodeGeneratorClient() {
  const [text, setText] = useState('123456789012');
  const [barcodeType, setBarcodeType] = useState('code128');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!text) {
      alert('Please enter barcode data');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/barcode-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          type: barcodeType,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert('Barcode generation failed');
    } finally {
      setLoading(false);
    }
  };

  const tips: Record<string, string> = {
    code128: 'Numbers and letters. Used in logistics',
    ean13: '13 digits exactly. European article number',
    ean8: '8 digits exactly. Compact EAN format',
    upc: '12 digits. Universal product code',
    code39: 'Alphanumeric. Industrial barcode',
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Barcode Data</h2>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter barcode data"
            className="jf-input"
          />
          <p style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
            Current length: {text.length} characters
          </p>
        </div>

        <div className="jf-section">
          <h2>Barcode Type</h2>
          <select value={barcodeType} onChange={(e) => setBarcodeType(e.target.value)} className="jf-input">
            <option value="code128">Code 128 (Alphanumeric)</option>
            <option value="ean13">EAN-13 (13 digits)</option>
            <option value="ean8">EAN-8 (8 digits)</option>
            <option value="upc">UPC (12 digits)</option>
            <option value="code39">Code 39 (Alphanumeric)</option>
          </select>
          <p style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>
            {tips[barcodeType as keyof typeof tips]}
          </p>
        </div>

        <button onClick={handleGenerate} disabled={loading || !text} className="jf-btn jf-btn-primary">
          {loading ? 'Generating...' : '📊 Generate Barcode'}
        </button>

        {result && (
          <div className="jf-result">
            <h3>✅ Barcode Generated!</h3>
            <div style={{ textAlign: 'center', marginTop: '15px', marginBottom: '15px', backgroundColor: '#f9fafb', padding: '20px', borderRadius: '8px' }}>
              <img src={result.barcodeUrl} alt="Barcode" style={{ maxWidth: '100%', height: 'auto' }} />
            </div>
            <p style={{ fontSize: '13px', color: '#666', textAlign: 'center', marginBottom: '15px' }}>
              Data: {result.data}
            </p>
            <a href={result.downloadUrl} download="barcode.png" className="jf-btn jf-btn-success">
              📥 Download Barcode
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
