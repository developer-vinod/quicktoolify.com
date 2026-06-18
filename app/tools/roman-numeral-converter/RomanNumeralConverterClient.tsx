'use client';
import { useState, useCallback } from 'react';

export default function RomanNumeralConverterClient() {
  const [arabicInput, setArabicInput] = useState('');
  const [romanOutput, setRomanOutput] = useState('');
  const [copied, setCopied] = useState('');

  const arabicToRoman = (num: number): string => {
    if (num <= 0 || num >= 4000) return 'Number out of range (1-3999)';

    const romanNumerals = [
      { value: 1000, numeral: 'M' },
      { value: 900, numeral: 'CM' },
      { value: 500, numeral: 'D' },
      { value: 400, numeral: 'CD' },
      { value: 100, numeral: 'C' },
      { value: 90, numeral: 'XC' },
      { value: 50, numeral: 'L' },
      { value: 40, numeral: 'XL' },
      { value: 10, numeral: 'X' },
      { value: 9, numeral: 'IX' },
      { value: 5, numeral: 'V' },
      { value: 4, numeral: 'IV' },
      { value: 1, numeral: 'I' },
    ];

    let roman = '';
    let remaining = num;

    for (const { value, numeral } of romanNumerals) {
      while (remaining >= value) {
        roman += numeral;
        remaining -= value;
      }
    }

    return roman;
  };

  const romanToArabic = (roman: string): number => {
    const romanValues: Record<string, number> = {
      I: 1,
      V: 5,
      X: 10,
      L: 50,
      C: 100,
      D: 500,
      M: 1000,
    };

    let total = 0;
    let prevValue = 0;

    for (let i = roman.length - 1; i >= 0; i--) {
      const currentValue = romanValues[roman[i]];
      if (!currentValue) throw new Error('Invalid Roman numeral');

      if (currentValue < prevValue) {
        total -= currentValue;
      } else {
        total += currentValue;
      }
      prevValue = currentValue;
    }

    return total;
  };

  const handleArabicToRoman = useCallback(() => {
    if (!arabicInput.trim()) return;

    try {
      const num = parseInt(arabicInput);
      if (isNaN(num)) throw new Error('Invalid number');
      const roman = arabicToRoman(num);
      setRomanOutput(roman);
    } catch (err: any) {
      setRomanOutput(`Error: ${err.message}`);
    }
  }, [arabicInput]);

  const handleRomanToArabic = useCallback(() => {
    if (!romanOutput.trim()) return;

    try {
      const num = romanToArabic(romanOutput.toUpperCase());
      setArabicInput(num.toString());
    } catch (err: any) {
      setArabicInput(`Error: ${err.message}`);
    }
  }, [romanOutput]);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <button onClick={handleArabicToRoman} className="jf-btn jf-btn-primary">
            → Roman
          </button>
          <button onClick={handleRomanToArabic} className="jf-btn jf-btn-primary" style={{ marginLeft: '8px' }}>
            ← Arabic
          </button>
          <button
            onClick={() => {
              setArabicInput('');
              setRomanOutput('');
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
              <span className="jf-editor-label">Arabic Number (1-3999)</span>
              <span className="jf-editor-meta">{arabicInput.length} chars</span>
            </div>
            <input
              type="number"
              value={arabicInput}
              onChange={(e) => setArabicInput(e.target.value)}
              className="jf-input"
              placeholder="Enter number (e.g., 1994, 2024)"
              min="1"
              max="3999"
              onKeyPress={(e) => e.key === 'Enter' && handleArabicToRoman()}
            />
            {arabicInput && (
              <button
                onClick={() => handleCopy(arabicInput, 'arabic')}
                className="jf-btn jf-btn-small"
                style={{ marginTop: '8px', width: '100%' }}
              >
                {copied === 'arabic' ? 'Copied!' : 'Copy'}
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
              <span className="jf-editor-label">Roman Numeral</span>
              <span className="jf-editor-meta">{romanOutput.length} chars</span>
            </div>
            <input
              type="text"
              value={romanOutput}
              onChange={(e) => setRomanOutput(e.target.value)}
              className="jf-input"
              placeholder="Enter Roman numeral (e.g., MCMXCIV, MMXXIV)"
              onKeyPress={(e) => e.key === 'Enter' && handleRomanToArabic()}
            />
            {romanOutput && !romanOutput.includes('Error') && (
              <button
                onClick={() => handleCopy(romanOutput, 'roman')}
                className="jf-btn jf-btn-small"
                style={{ marginTop: '8px', width: '100%' }}
              >
                {copied === 'roman' ? 'Copied!' : 'Copy'}
              </button>
            )}
          </div>
        </div>

        <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <p style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>Roman Numeral Legend:</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11px', color: '#64748b' }}>
            <p>I = 1, V = 5</p>
            <p>X = 10, L = 50</p>
            <p>C = 100, D = 500</p>
            <p>M = 1000</p>
          </div>
          <p style={{ margin: '8px 0 0 0', fontSize: '11px', color: '#64748b' }}>Examples: 1994 = MCMXCIV, 2024 = MMXXIV</p>
        </div>
      </div>
    </section>
  );
}
