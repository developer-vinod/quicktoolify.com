'use client';

import React, { useState } from 'react';

interface ValidationResult {
  field: string;
  type: string;
  status: 'valid' | 'invalid';
  message: string;
}

export default function DataValidatorClient() {
  const [csvInput, setCsvInput] = useState('name,email,age\nJohn,john@example.com,30\nJane,invalid-email,25');
  const [results, setResults] = useState<ValidationResult[]>([]);

  const validateData = () => {
    const lines = csvInput.trim().split('\n');
    if (lines.length < 2) {
      alert('Please provide header and at least one data row');
      return;
    }

    const headers = lines[0].split(',').map(h => h.trim());
    const validationRules: { [key: string]: (val: string) => boolean } = {
      email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      age: (val) => !isNaN(Number(val)) && Number(val) > 0 && Number(val) < 150,
      name: (val) => val.length > 0 && val.length < 100,
    };

    const newResults: ValidationResult[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      for (let j = 0; j < headers.length; j++) {
        const field = headers[j].toLowerCase();
        const value = values[j];
        const isValid = validationRules[field] ? validationRules[field](value) : value.length > 0;

        newResults.push({
          field: `Row ${i}, ${headers[j]}`,
          type: field,
          status: isValid ? 'valid' : 'invalid',
          message: isValid ? `✓ Valid ${field}` : `✗ Invalid ${field}`,
        });
      }
    }

    setResults(newResults);
  };

  const invalidCount = results.filter(r => r.status === 'invalid').length;
  const validCount = results.filter(r => r.status === 'valid').length;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }} className="jf-wrapper">
      <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
        CSV Data to Validate:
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

      <button
        onClick={validateData}
        style={{
          padding: '10px 20px',
          backgroundColor: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontWeight: 'bold'
        }}
      >
        Validate Data
      </button>

      {results.length > 0 && (
        <div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px',
            marginBottom: '20px'
          }}>
            <div style={{ padding: '15px', backgroundColor: '#dcfce7', borderRadius: '4px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#16a34a' }}>{validCount}</div>
              <div style={{ fontSize: '14px', color: '#374151' }}>Valid Records</div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#fee2e2', borderRadius: '4px' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc2626' }}>{invalidCount}</div>
              <div style={{ fontSize: '14px', color: '#374151' }}>Invalid Records</div>
            </div>
          </div>

          <h3>Validation Results</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              borderCollapse: 'collapse',
              width: '100%',
              border: '1px solid #ddd'
            }}>
              <thead style={{ backgroundColor: '#f5f5f5' }}>
                <tr>
                  <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Field</th>
                  <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Type</th>
                  <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Status</th>
                  <th style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left' }}>Message</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid #ddd', padding: '8px' }}>{result.field}</td>
                    <td style={{ border: '1px solid #ddd', padding: '8px' }}>{result.type}</td>
                    <td style={{
                      border: '1px solid #ddd',
                      padding: '8px',
                      color: result.status === 'valid' ? '#16a34a' : '#dc2626',
                      fontWeight: 'bold'
                    }}>
                      {result.status.toUpperCase()}
                    </td>
                    <td style={{ border: '1px solid #ddd', padding: '8px' }}>{result.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
