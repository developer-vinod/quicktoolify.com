'use client';

import { useState } from 'react';

export default function DuplicateFileFinderClient() {
  const [files, setFiles] = useState<Array<{ id: string; name: string; size: number }>>([]);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleFileAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);
    const converted = newFiles.map((f) => ({
      id: Date.now().toString() + Math.random(),
      name: f.name,
      size: f.size,
    }));
    setFiles([...files, ...converted]);
  };

  const handleRemoveFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const handleScan = async () => {
    if (files.length < 2) {
      alert('Please add at least 2 files');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/duplicate-file-finder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          files: files.map((f) => ({ name: f.name, size: f.size })),
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert('Scan failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Add Files</h2>
          <input
            type="file"
            onChange={handleFileAdd}
            multiple
            className="jf-input-file"
          />
          <p style={{ marginTop: '10px', fontSize: '13px', color: '#666' }}>
            Add multiple files to find duplicates
          </p>
        </div>

        {files.length > 0 && (
          <div className="jf-section">
            <h2>Files ({files.length})</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '250px', overflowY: 'auto' }}>
              {files.map((file) => (
                <div
                  key={file.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px',
                    backgroundColor: '#f3f4f6',
                    borderRadius: '6px',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: '13px', fontWeight: 'bold' }}>📄 {file.name}</p>
                    <p style={{ margin: '3px 0 0 0', fontSize: '12px', color: '#666' }}>
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <button onClick={() => handleRemoveFile(file.id)} className="jf-btn jf-btn-danger" style={{ padding: '4px 8px' }}>
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <button onClick={handleScan} disabled={loading || files.length < 2} className="jf-btn jf-btn-primary">
          {loading ? 'Scanning...' : '🔍 Scan for Duplicates'}
        </button>

        {result && (
          <div className="jf-result">
            <h3>✅ Scan Complete!</h3>
            <p>Total files: {result.totalFiles}</p>
            <p>Duplicates found: {result.duplicateGroups}</p>
            {result.duplicateGroups > 0 && (
              <p style={{ color: '#ef4444', fontWeight: 'bold' }}>
                Potential space to free: {(result.spaceTofree / 1024 / 1024).toFixed(2)} MB
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
