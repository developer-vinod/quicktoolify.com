'use client';

import { useState } from 'react';

export default function ImageBatchConverterClient() {
  const [files, setFiles] = useState<Array<{ id: string; name: string; type: string }>>([]);
  const [targetFormat, setTargetFormat] = useState('png');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleFileAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);
    const converted = newFiles.map((f) => ({
      id: Date.now().toString() + Math.random(),
      name: f.name,
      type: f.type,
    }));
    setFiles([...files, ...converted]);
  };

  const handleRemoveFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const handleConvert = async () => {
    if (files.length === 0) {
      alert('Please add at least one image');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/image-batch-converter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          files: files.map((f) => f.name),
          targetFormat,
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert('Conversion failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Add Images</h2>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileAdd}
            multiple
            className="jf-input-file"
          />
          <p style={{ marginTop: '10px', fontSize: '13px', color: '#666' }}>
            Add multiple images at once for batch conversion
          </p>
        </div>

        {files.length > 0 && (
          <div className="jf-section">
            <h2>Files ({files.length})</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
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
                  <p style={{ margin: 0, fontSize: '13px' }}>📄 {file.name}</p>
                  <button onClick={() => handleRemoveFile(file.id)} className="jf-btn jf-btn-danger" style={{ padding: '4px 8px' }}>
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="jf-section">
          <h2>Target Format</h2>
          <select value={targetFormat} onChange={(e) => setTargetFormat(e.target.value)} className="jf-input">
            <option value="png">PNG</option>
            <option value="jpg">JPG/JPEG</option>
            <option value="webp">WebP</option>
            <option value="gif">GIF</option>
            <option value="svg">SVG</option>
          </select>
        </div>

        <button onClick={handleConvert} disabled={loading || files.length === 0} className="jf-btn jf-btn-primary">
          {loading ? 'Converting...' : '🔄 Convert Batch'}
        </button>

        {result && (
          <div className="jf-result">
            <h3>✅ Conversion Complete!</h3>
            <p>Converted {result.count} images to {targetFormat.toUpperCase()}</p>
            <a href={result.downloadUrl} className="jf-btn jf-btn-success">
              📥 Download All
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
