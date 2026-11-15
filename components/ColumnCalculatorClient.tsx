'use client';

import React, { useState } from 'react';

export default function ColumnCalculatorClient() {
  const [csvData, setCsvData] = useState('Value\n10\n20\n30\n40\n50');
  const [results, setResults] = useState<{ sum: number; avg: number; min: number; max: number; count: number } | null>(null);

  const calculate = () => {
    const lines = csvData.trim().split('\n');
    const values = lines.slice(1).map(v => parseFloat(v.trim())).filter(v => !isNaN(v));

    if (values.length === 0) {
      alert('No valid numbers found');
      return;
    }

    const sum = values.reduce((a, b) => a + b, 0);
    const avg = sum / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);

    setResults({ sum, avg, min, max, count: values.length });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }} className="jf-wrapper">
      <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
        CSV Column Data:
      </label>
      <textarea
        value={csvData}
        onChange={(e) => setCsvData(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          border: '1px solid #ddd',
          borderRadius: '4px',
          fontFamily: 'monospace',
          minHeight: '150px',
          marginBottom: '15px'
        }}
      />

      <button
        onClick={calculate}
        style={{
          padding: '10px 20px',
          backgroundColor: '#f59e0b',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontWeight: 'bold'
        }}
      >
        Calculate
      </button>

      {results && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '15px'
        }}>
          <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px', border: '1px solid #fcd34d' }}>
            <div style={{ fontSize: '12px', color: '#374151', marginBottom: '5px' }}>SUM</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>{results.sum.toFixed(2)}</div>
          </div>
          <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px', border: '1px solid #fcd34d' }}>
            <div style={{ fontSize: '12px', color: '#374151', marginBottom: '5px' }}>AVERAGE</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>{results.avg.toFixed(2)}</div>
          </div>
          <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px', border: '1px solid #fcd34d' }}>
            <div style={{ fontSize: '12px', color: '#374151', marginBottom: '5px' }}>MIN</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>{results.min.toFixed(2)}</div>
          </div>
          <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px', border: '1px solid #fcd34d' }}>
            <div style={{ fontSize: '12px', color: '#374151', marginBottom: '5px' }}>MAX</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>{results.max.toFixed(2)}</div>
          </div>
          <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px', border: '1px solid #fcd34d' }}>
            <div style={{ fontSize: '12px', color: '#374151', marginBottom: '5px' }}>COUNT</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>{results.count}</div>
          </div>
        </div>
      )}
    </div>
  );
}
