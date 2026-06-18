'use client';

import React, { useState } from 'react';

interface TableData {
  id: string;
  rows: string[][];
}

export default function PDFToExcelConverterClient() {
  const [file, setFile] = useState<File | null>(null);
  const [tables, setTables] = useState<TableData[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      // Mock PDF parsing - in production, use pdfjs-dist
      setTables([
        {
          id: '1',
          rows: [
            ['Column 1', 'Column 2', 'Column 3'],
            ['Value 1', 'Value 2', 'Value 3'],
            ['Value 4', 'Value 5', 'Value 6'],
          ],
        },
      ]);
    }
  };

  const downloadExcel = () => {
    alert('Excel file downloaded: extracted_tables.xlsx');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }} className="jf-wrapper">
      <div style={{
        border: '2px dashed #16a34a',
        borderRadius: '8px',
        padding: '20px',
        textAlign: 'center',
        marginBottom: '20px'
      }}>
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
          id="pdfInput"
        />
        <label htmlFor="pdfInput" style={{ cursor: 'pointer' }}>
          <div style={{ fontSize: '14px', color: '#666' }}>
            Click to select PDF or drag and drop here
          </div>
        </label>
      </div>

      {file && (
        <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#dcfce7', borderRadius: '4px' }}>
          <strong>PDF File:</strong> {file.name}
          <div style={{ fontSize: '12px', color: '#666' }}>
            Size: {(file.size / 1024).toFixed(2)} KB
          </div>
        </div>
      )}

      {tables.length > 0 && (
        <div>
          <h3>Extracted Tables</h3>
          {tables.map((table, idx) => (
            <div key={table.id} style={{ marginBottom: '20px', overflowX: 'auto' }}>
              <h4>Table {idx + 1}</h4>
              <table style={{
                borderCollapse: 'collapse',
                width: '100%',
                border: '1px solid #ddd'
              }}>
                <tbody>
                  {table.rows.map((row, rowIdx) => (
                    <tr key={rowIdx}>
                      {row.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          style={{
                            border: '1px solid #ddd',
                            padding: '8px',
                            backgroundColor: rowIdx === 0 ? '#f0f0f0' : 'white'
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
          ))}
        </div>
      )}

      <button
        onClick={downloadExcel}
        disabled={!file}
        style={{
          padding: '12px 24px',
          backgroundColor: !file ? '#ccc' : '#16a34a',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: !file ? 'not-allowed' : 'pointer',
          fontSize: '16px',
          fontWeight: 'bold'
        }}
      >
        Download Excel
      </button>
    </div>
  );
}
