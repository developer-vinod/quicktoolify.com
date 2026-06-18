'use client';

import { useState } from 'react';

export default function FileHashCheckerClient() {
  const [file, setFile] = useState<any>(null);
  const [hashType, setHashType] = useState('sha256');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setResult(null);
    }
  };

  const handleCalculate = async () => {
    if (!file) {
      alert('Please select a file');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/file-hash-checker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          fileSize: file.size,
          hashType,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert('Hash calculation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Upload File</h2>
          <input
            type="file"
            onChange={handleFileUpload}
            className="jf-input-file"
          />
          {file && (
            <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#f3f4f6', borderRadius: '6px' }}>
              <p style={{ margin: 0, fontWeight: 'bold' }}>📄 {file.name}</p>
              <p style={{ margin: '5px 0 0 0', fontSize: '12px', color: '#666' }}>
                Size: {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}
        </div>

        <div className="jf-section">
          <h2>Hash Algorithm</h2>
          <select value={hashType} onChange={(e) => setHashType(e.target.value)} className="jf-input">
            <option value="md5">MD5 (Fast, 128-bit)</option>
            <option value="sha1">SHA-1 (Cryptographic)</option>
            <option value="sha256">SHA-256 (Secure, Recommended)</option>
            <option value="sha512">SHA-512 (Very Secure)</option>
          </select>
        </div>

        <button onClick={handleCalculate} disabled={loading || !file} className="jf-btn jf-btn-primary">
          {loading ? 'Calculating...' : '🔐 Calculate Hash'}
        </button>

        {result && (
          <div className="jf-result">
            <h3>✅ Hash Calculated</h3>
            <div style={{ marginTop: '15px' }}>
              <p style={{ fontWeight: 'bold', marginBottom: '5px' }}>File: {result.fileName}</p>
              <p style={{ fontWeight: 'bold', marginBottom: '5px' }}>{hashType.toUpperCase()} Hash:</p>
              <div
                style={{
                  backgroundColor: '#f3f4f6',
                  padding: '12px',
                  borderRadius: '6px',
                  fontFamily: 'monospace',
                  fontSize: '12px',
                  wordBreak: 'break-all',
                  marginBottom: '10px',
                }}
              >
                {result.hash}
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(result.hash);
                  alert('Hash copied!');
                }}
                className="jf-btn jf-btn-success"
              >
                📋 Copy Hash
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
