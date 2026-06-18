'use client';
import { useState } from 'react';

export default function CSVToJSONConverterClient() {
  const [csvText, setCsvText] = useState('');
  const [jsonOutput, setJsonOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [hasHeader, setHasHeader] = useState(true);
  const [error, setError] = useState('');

  // Simple CSV parser that handles quoted fields
  const parseCSV = (csv: string): string[][] => {
    const rows: string[][] = [];
    let row: string[] = [];
    let current = '';
    let insideQuotes = false;

    for (let i = 0; i < csv.length; i++) {
      const char = csv[i];
      const nextChar = csv[i + 1];

      if (char === '"') {
        if (insideQuotes && nextChar === '"') {
          current += '"';
          i++; // Skip next quote
        } else {
          insideQuotes = !insideQuotes;
        }
      } else if (char === ',' && !insideQuotes) {
        row.push(current.trim());
        current = '';
      } else if ((char === '\n' || char === '\r') && !insideQuotes) {
        if (current.length > 0 || row.length > 0) {
          row.push(current.trim());
          if (row.some((cell) => cell.length > 0)) {
            rows.push(row);
          }
          row = [];
          current = '';
        }
        if (char === '\r' && nextChar === '\n') {
          i++; // Skip \n in \r\n
        }
      } else {
        current += char;
      }
    }

    if (current.length > 0 || row.length > 0) {
      row.push(current.trim());
      if (row.some((cell) => cell.length > 0)) {
        rows.push(row);
      }
    }

    return rows;
  };

  const handleConvert = () => {
    if (!csvText.trim()) {
      setError('Please paste CSV data');
      return;
    }

    try {
      const data = parseCSV(csvText);
      if (data.length === 0) {
        setError('No data to convert');
        return;
      }

      let jsonArray = [];

      if (hasHeader && data.length > 1) {
        const headers = data[0];
        for (let i = 1; i < data.length; i++) {
          const obj: any = {};
          headers.forEach((header: string, idx: number) => {
            obj[header] = data[i][idx] || '';
          });
          jsonArray.push(obj);
        }
      } else {
        jsonArray = data.map((row) =>
          row.reduce((acc: any, cell: string, idx: number) => {
            acc[`column_${idx + 1}`] = cell;
            return acc;
          }, {})
        );
      }

      setJsonOutput(JSON.stringify(jsonArray, null, 2));
      setError('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
              <input
                type="checkbox"
                checked={hasHeader}
                onChange={(e) => setHasHeader(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              First row is header
            </label>
            <button onClick={handleConvert} className="jf-btn jf-btn-primary" style={{ marginLeft: '12px' }}>
              Convert to JSON
            </button>
          </div>
          <div className="jf-toolbar-right">
            <button onClick={handleCopy} disabled={!jsonOutput} className="jf-btn jf-btn-primary">
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Paste CSV Data</span>
              <span className="jf-editor-meta">{csvText.length} chars</span>
            </div>
            <textarea
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              className="jf-textarea"
              placeholder="Paste your CSV data here...&#10;Example:&#10;Name,Age,City&#10;John,30,NYC&#10;Jane,25,LA"
              style={{ minHeight: '300px' }}
            />
            {error && <div style={{ marginTop: '8px', color: '#ef4444', fontSize: '12px', fontWeight: 600 }}>⚠️ {error}</div>}
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">JSON Output</span>
              <span className="jf-editor-meta">{jsonOutput.length} chars</span>
            </div>
            <textarea
              value={jsonOutput}
              readOnly
              className="jf-textarea"
              placeholder="JSON output will appear here..."
              style={{ minHeight: '300px', backgroundColor: '#f8fafc' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
