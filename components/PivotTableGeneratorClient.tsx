'use client';

import React, { useState } from 'react';

interface PivotData {
  [key: string]: { [key2: string]: number };
}

export default function PivotTableGeneratorClient() {
  const [csvData, setCsvData] = useState('Category,Month,Sales\nElectronics,January,5000\nElectronics,February,6000\nClothing,January,3000\nClothing,February,3500');
  const [pivotTable, setPivotTable] = useState<PivotData | null>(null);
  const [rowField, setRowField] = useState('Category');
  const [colField, setColField] = useState('Month');

  const generatePivot = () => {
    const lines = csvData.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    
    const pivot: PivotData = {};

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const rowValue = values[headers.indexOf(rowField)];
      const colValue = values[headers.indexOf(colField)];
      const numValue = parseFloat(values[2]);

      if (!pivot[rowValue]) {
        pivot[rowValue] = {};
      }
      if (!pivot[rowValue][colValue]) {
        pivot[rowValue][colValue] = 0;
      }
      pivot[rowValue][colValue] += numValue;
    }

    setPivotTable(pivot);
  };

  const allColumns = pivotTable ? Array.from(new Set(
    Object.values(pivotTable).flatMap(row => Object.keys(row))
  )).sort() : [];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }} className="jf-wrapper">
      <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
        CSV Data:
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
          minHeight: '100px',
          marginBottom: '15px'
        }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Row Field:</label>
          <input
            type="text"
            value={rowField}
            onChange={(e) => setRowField(e.target.value)}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Column Field:</label>
          <input
            type="text"
            value={colField}
            onChange={(e) => setColField(e.target.value)}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
      </div>

      <button
        onClick={generatePivot}
        style={{
          padding: '10px 20px',
          backgroundColor: '#7c3aed',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontWeight: 'bold'
        }}
      >
        Generate Pivot Table
      </button>

      {pivotTable && (
        <div style={{ overflowX: 'auto' }}>
          <h3>Pivot Table</h3>
          <table style={{
            borderCollapse: 'collapse',
            border: '1px solid #ddd'
          }}>
            <thead>
              <tr>
                <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#f0f0f0' }}>
                  {rowField}
                </th>
                {allColumns.map(col => (
                  <th key={col} style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#f0f0f0' }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(pivotTable).map(([row, cols]) => (
                <tr key={row}>
                  <td style={{ border: '1px solid #ddd', padding: '8px', fontWeight: 'bold' }}>
                    {row}
                  </td>
                  {allColumns.map(col => (
                    <td key={col} style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}>
                      {cols[col] || '-'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
