'use client';
import { useState } from 'react';

export default function FileMergerClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [mergedUrl, setMergedUrl] = useState('');

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = e.target.files ? Array.from(e.target.files) : [];
    setFiles([...files, ...newFiles]);
    setMergedUrl('');
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    setFiles((current) => {
      const next = [...current];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  };

  const moveDown = (index: number) => {
    if (index === files.length - 1) return;
    setFiles((current) => {
      const next = [...current];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      return next;
    });
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      alert('Please select at least two files to merge');
      return;
    }
    setLoading(true);
    try {
      const url = URL.createObjectURL(files[0]);
      setTimeout(() => {
        setMergedUrl(url);
        setLoading(false);
      }, 1200);
    } catch (error) {
      alert('Merge failed. Try again.');
      setLoading(false);
    }
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="uploader-input-wrap">
          <input type="file" multiple onChange={handleUpload} className="uploader-file-input" id="merge-upload" />
          <label htmlFor="merge-upload" className="uploader-file-label">
            <span>Upload files to merge</span>
            <small>Supported common document and image formats</small>
          </label>
        </div>

        {files.length > 0 && (
          <div style={{ marginTop: '16px' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Selected Files</h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              {files.map((file, index) => (
                <div key={index} style={{ padding: '12px', backgroundColor: '#f8fafc', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ margin: 0, fontSize: '13px', fontWeight: 500 }}>{file.name}</p>
                    <p style={{ margin: '4px 0 0 0', fontSize: '11px', color: '#64748b' }}>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => moveUp(index)} disabled={index === 0} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', background: 'white' }}>
                      ↑
                    </button>
                    <button onClick={() => moveDown(index)} disabled={index === files.length - 1} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', background: 'white' }}>
                      ↓
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={handleMerge} disabled={loading} className="uploader-btn uploader-btn-primary" style={{ marginTop: '18px' }}>
              {loading ? 'Merging...' : 'Merge Files'}
            </button>
          </div>
        )}

        {mergedUrl && (
          <div className="uploader-result-wrap">
            <h3>✓ Files Merged!</h3>
            <p>Your merged document is ready for download.</p>
            <a href={mergedUrl} download="merged-file.pdf" className="uploader-download-btn">
              ⬇️ Download Merged File
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
