'use client';
import { useState, useCallback } from 'react';

export default function HexToDecimalConverterClient() {
  const [hexInput, setHexInput] = useState('');
  const [decimalOutput, setDecimalOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleConvert = useCallback(() => {
    if (!hexInput.trim()) return;

    try {
      const hex = hexInput.toUpperCase().replace(/^0X/, '');
      const decimal = parseInt(hex, 16);
      setDecimalOutput(decimal.toString());
    } catch {
      setDecimalOutput('Invalid hexadecimal');
    }
  }, [hexInput]);

  const handleReverseConvert = useCallback(() => {
    if (!decimalOutput.trim()) return;

    try {
      const num = parseInt(decimalOutput);
      if (num < 0) throw new Error('Negative numbers not supported');
      const hex = num.toString(16).toUpperCase();
      setHexInput(hex);
    } catch {
      setHexInput('Invalid decimal');
    }
  }, [decimalOutput]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <button onClick={handleConvert} className="jf-btn jf-btn-primary">
            Hex → Decimal
          </button>
          <button onClick={handleReverseConvert} className="jf-btn jf-btn-primary" style={{ marginLeft: '8px' }}>
            Decimal → Hex
          </button>
          <button
            onClick={() => {
              setHexInput('');
              setDecimalOutput('');
            }}
            className="jf-btn jf-btn-ghost"
            style={{ marginLeft: '8px' }}
          >
            Clear
          </button>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Hexadecimal (Base 16)</span>
              <span className="jf-editor-meta">{hexInput.length} chars</span>
            </div>
            <input
              type="text"
              value={hexInput}
              onChange={(e) => setHexInput(e.target.value)}
              className="jf-input"
              placeholder="Enter hexadecimal (e.g., FF, 1A2B, 0xABCD)"
              onKeyPress={(e) => e.key === 'Enter' && handleConvert()}
            />
            {hexInput && (
              <button
                onClick={() => handleCopy(hexInput)}
                className="jf-btn jf-btn-small"
                style={{ marginTop: '8px', width: '100%' }}
              >
                {copied ? 'Copied!' : 'Copy Hex'}
              </button>
            )}
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Decimal (Base 10)</span>
              <span className="jf-editor-meta">{decimalOutput.length} chars</span>
            </div>
            <input
              type="text"
              value={decimalOutput}
              onChange={(e) => setDecimalOutput(e.target.value)}
              className="jf-input"
              placeholder="Enter decimal (e.g., 255, 42, 1000)"
              onKeyPress={(e) => e.key === 'Enter' && handleReverseConvert()}
            />
            {decimalOutput && (
              <button
                onClick={() => handleCopy(decimalOutput)}
                className="jf-btn jf-btn-small"
                style={{ marginTop: '8px', width: '100%' }}
              >
                {copied ? 'Copied!' : 'Copy Decimal'}
              </button>
            )}
          </div>
        </div>

        <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <p style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>Conversion Examples:</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• FF (hex) = 255 (dec)</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• 1A2B (hex) = 6699 (dec)</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• 1000 (dec) = 3E8 (hex)</p>
        </div>
      </div>
    </section>
  );
}
