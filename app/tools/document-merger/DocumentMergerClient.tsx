'use client';

import { useState } from 'react';

export default function DocumentMergerClient() {
  const [files, setFiles] = useState<Array<{ id: string; name: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleFileAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);
    const converted = newFiles.map((f) => ({
      id: Date.now().toString() + Math.random(),
      name: f.name,
    }));
    setFiles([...files, ...converted]);
  };

  const handleRemoveFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const handleMoveUp = (id: string) => {
    const idx = files.findIndex((f) => f.id === id);
    if (idx > 0) {
      const newFiles = [...files];
      [newFiles[idx], newFiles[idx - 1]] = [newFiles[idx - 1], newFiles[idx]];
      setFiles(newFiles);
    }
  };

  const handleMoveDown = (id: string) => {
    const idx = files.findIndex((f) => f.id === id);
    if (idx < files.length - 1) {
      const newFiles = [...files];
      [newFiles[idx], newFiles[idx + 1]] = [newFiles[idx + 1], newFiles[idx]];
      setFiles(newFiles);
    }
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      alert('Please add at least 2 documents');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/document-merger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          files: files.map((f) => f.name),
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert('Merge failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Add Documents</h2>
          <input
            type="file"
            accept=".doc,.docx,.pdf,.txt"
            onChange={handleFileAdd}
            multiple
            className="jf-input-file"
          />
          <p style={{ marginTop: '10px', fontSize: '13px', color: '#666' }}>
            Supported: Word (.docx), PDF, Text files
          </p>
        </div>

        {files.length > 0 && (
          <div className="jf-section">
            <h2>Documents ({files.length})</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '250px', overflowY: 'auto' }}>
              {files.map((file, idx) => (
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
                    <span style={{ fontWeight: 'bold', color: '#666', minWidth: '20px' }}>{idx + 1}.</span>
                    <p style={{ margin: 0, fontSize: '13px' }}>📄 {file.name}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button
                      onClick={() => handleMoveUp(file.id)}
                      disabled={idx === 0}
                      className="jf-btn"
                      style={{ padding: '4px 8px', fontSize: '12px' }}
                    >
                      ▲
                    </button>
                    <button
                      onClick={() => handleMoveDown(file.id)}
                      disabled={idx === files.length - 1}
                      className="jf-btn"
                      style={{ padding: '4px 8px', fontSize: '12px' }}
                    >
                      ▼
                    </button>
                    <button onClick={() => handleRemoveFile(file.id)} className="jf-btn jf-btn-danger" style={{ padding: '4px 8px' }}>
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button onClick={handleMerge} disabled={loading || files.length < 2} className="jf-btn jf-btn-primary">
          {loading ? 'Merging...' : '📑 Merge Documents'}
        </button>

        {result && (
          <div className="jf-result">
            <h3>✅ Documents Merged!</h3>
            <p>Combined {result.count} documents into one</p>
            <a href={result.downloadUrl} download={result.fileName} className="jf-btn jf-btn-success">
              📥 Download Merged Document
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
