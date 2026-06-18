'use client';

import React, { useState } from 'react';

export default function JSONToCSVConverterClient() {
  const [jsonInput, setJsonInput] = useState('[\n  {"name": "John", "age": 30, "email": "john@example.com"},\n  {"name": "Jane", "age": 25, "email": "jane@example.com"}\n]');
  const [csvOutput, setCsvOutput] = useState('');
  const [error, setError] = useState('');

  const convertToCSV = () => {
    try {
      const data = JSON.parse(jsonInput);
      
      if (!Array.isArray(data) || data.length === 0) {
        setError('Input must be a non-empty JSON array');
        setCsvOutput('');
        return;
      }

      const keys = Object.keys(data[0]);
      const csvRows = [keys.join(',')];
      
      for (const obj of data) {
        const values = keys.map(key => {
          const value = obj[key];
          if (typeof value === 'string' && value.includes(',')) {
            return `"${value}"`;
          }
          return value;
        });
        csvRows.push(values.join(','));
      }

      setCsvOutput(csvRows.join('\n'));
      setError('');
    } catch (err) {
      setError('Invalid JSON format');
      setCsvOutput('');
    }
  };

  const downloadCSV = () => {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvOutput));
    element.setAttribute('download', 'data.csv');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }} className="jf-wrapper">
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
          JSON Input:
        </label>
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontFamily: 'monospace',
            minHeight: '150px'
          }}
        />
      </div>

      {error && (
        <div style={{
          padding: '10px',
          backgroundColor: '#fee2e2',
          color: '#991b1b',
          borderRadius: '4px',
          marginBottom: '15px'
        }}>
          {error}
        </div>
      )}

      <button
        onClick={convertToCSV}
        style={{
          padding: '10px 20px',
          backgroundColor: '#16a34a',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontWeight: 'bold'
        }}
      >
        Convert to CSV
      </button>

      {csvOutput && (
        <div>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
            CSV Output:
          </label>
          <textarea
            value={csvOutput}
            readOnly
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontFamily: 'monospace',
              minHeight: '150px',
              backgroundColor: '#f5f5f5'
            }}
          />
          <button
            onClick={downloadCSV}
            style={{
              padding: '10px 20px',
              backgroundColor: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '10px',
              fontWeight: 'bold'
            }}
          >
            Download CSV
          </button>
        </div>
      )}
    </div>
  );
}
