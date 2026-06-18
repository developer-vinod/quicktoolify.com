'use client';

import React, { useState } from 'react';

interface CSVRow {
  id: string;
  data: string[];
  isDuplicate: boolean;
}

export default function ExcelDuplicateRemoverClient() {
  const [csvInput, setCsvInput] = useState('Name,Email\nJohn,john@example.com\nJane,jane@example.com\nJohn,john@example.com\nBob,bob@example.com');
  const [rows, setRows] = useState<CSVRow[]>([]);
  const [removedCount, setRemovedCount] = useState(0);

  const findDuplicates = () => {
    const lines = csvInput.trim().split('\n');
    const headers = lines[0];
    const seenRows = new Set<string>();
    const processedRows: CSVRow[] = [];
    let duplicateCount = 0;

    processedRows.push({
      id: '0',
      data: lines[0].split(',').map(v => v.trim()),
      isDuplicate: false
    });

    for (let i = 1; i < lines.length; i++) {
      const rowKey = lines[i].trim();
      const isDuplicate = seenRows.has(rowKey);
      
      processedRows.push({
        id: i.toString(),
        data: lines[i].split(',').map(v => v.trim()),
        isDuplicate
      });

      if (isDuplicate) {
        duplicateCount++;
      } else {
        seenRows.add(rowKey);
      }
    }

    setRows(processedRows);
    setRemovedCount(duplicateCount);
  };

  const removeDuplicates = () => {
    const filteredRows = rows.filter(r => !r.isDuplicate);
    const csv = filteredRows.map(r => r.data.join(',')).join('\n');
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', 'cleaned_data.csv');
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

      <button
        onClick={findDuplicates}
        style={{
          padding: '10px 20px',
          backgroundColor: '#ec4899',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontWeight: 'bold'
        }}
      >
        Find Duplicates
      </button>

      {rows.length > 0 && (
        <div>
          <div style={{
            padding: '15px',
            backgroundColor: '#fee2e2',
            borderRadius: '4px',
            marginBottom: '20px',
            border: '1px solid #fecaca'
          }}>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#991b1b' }}>
              {removedCount} Duplicate Rows Found
            </div>
            <div style={{ fontSize: '14px', color: '#7f1d1d', marginTop: '5px' }}>
              {rows.length - removedCount - 1} unique rows will remain
            </div>
          </div>

          <h3>Data Preview</h3>
          <div style={{ overflowX: 'auto', marginBottom: '20px' }}>
            <table style={{
              borderCollapse: 'collapse',
              width: '100%',
              border: '1px solid #ddd'
            }}>
              <tbody>
                {rows.slice(0, 20).map((row, idx) => (
                  <tr key={row.id} style={{
                    backgroundColor: row.isDuplicate ? '#fee2e2' : (idx === 0 ? '#f0f0f0' : 'white')
                  }}>
                    {row.data.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        style={{
                          border: '1px solid #ddd',
                          padding: '8px',
                          color: row.isDuplicate ? '#991b1b' : 'inherit',
                          fontWeight: row.isDuplicate ? 'bold' : 'normal'
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            onClick={removeDuplicates}
            style={{
              padding: '10px 20px',
              backgroundColor: '#16a34a',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Download Cleaned Data
          </button>
        </div>
      )}
    </div>
  );
}
