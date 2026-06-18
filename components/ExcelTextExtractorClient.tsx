'use client';

import React, { useState } from 'react';

export default function ExcelTextExtractorClient() {
  const [csvInput, setCsvInput] = useState('Name,Email,Phone\nJohn Doe,john@example.com,555-1234\nJane Smith,jane@example.com,555-5678');
  const [selectedColumn, setSelectedColumn] = useState('Name');
  const [extractedText, setExtractedText] = useState('');

  const extract = () => {
    const lines = csvInput.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    const columnIndex = headers.indexOf(selectedColumn);

    if (columnIndex === -1) {
      alert('Column not found');
      return;
    }

    const extracted = lines.slice(1)
      .map(line => line.split(',')[columnIndex].trim())
      .filter(val => val.length > 0)
      .join('\n');

    setExtractedText(extracted);
  };

  const headers = csvInput.trim().split('\n')[0].split(',').map(h => h.trim());

  const downloadText = () => {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(extractedText));
    element.setAttribute('download', 'extracted_text.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }} className="jf-wrapper">
      <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
        CSV Data:
      </label>
      <textarea
        value={csvInput}
        onChange={(e) => setCsvInput(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          border: '1px solid #ddd',
          borderRadius: '4px',
          fontFamily: 'monospace',
          minHeight: '120px',
          marginBottom: '15px'
        }}
      />

      <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
        Select Column to Extract:
      </label>
      <select
        value={selectedColumn}
        onChange={(e) => setSelectedColumn(e.target.value)}
        style={{
          width: '100%',
          padding: '8px',
          border: '1px solid #ddd',
          borderRadius: '4px',
          marginBottom: '15px',
          fontSize: '14px'
        }}
      >
        {headers.map(header => (
          <option key={header} value={header}>
            {header}
          </option>
        ))}
      </select>

      <button
        onClick={extract}
        style={{
          padding: '10px 20px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontWeight: 'bold'
        }}
      >
        Extract Text
      </button>

      {extractedText && (
        <div>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
            Extracted Text:
          </label>
          <textarea
            value={extractedText}
            readOnly
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontFamily: 'monospace',
              minHeight: '120px',
              backgroundColor: '#f5f5f5',
              marginBottom: '15px'
            }}
          />
          <button
            onClick={downloadText}
            style={{
              padding: '10px 20px',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Download Text
          </button>
        </div>
      )}
    </div>
  );
}
