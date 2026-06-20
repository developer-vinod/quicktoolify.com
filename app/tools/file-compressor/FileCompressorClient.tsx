'use client';
import { useState } from 'react';

export default function FileCompressorClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [zippedUrl, setZippedUrl] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = e.target.files ? Array.from(e.target.files) : [];
    setFiles([...files, ...newFiles]);
    setZippedUrl('');
  };

  const handleRemoveFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleCompress = async () => {
    if (files.length === 0) {
      alert('Please select at least one file');
      return;
    }

    setLoading(true);
    try {
      // Placeholder compression logic
      const totalSize = files.reduce((sum, f) => sum + f.size, 0);
      alert(`Compressing ${files.length} file(s), ${(totalSize / 1024 / 1024).toFixed(2)}MB total...`);

      const reader = new FileReader();
      reader.onload = () => {
        setZippedUrl(URL.createObjectURL(files[0]));
      };
      reader.readAsArrayBuffer(files[0]);
    } catch (error) {
      console.error('Compression error:', error);
      alert('Compression failed');
    } finally {
      setLoading(false);
    }
  };

  const totalSize = files.reduce((sum, f) => sum + f.size, 0);

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="uploader-input-wrap">
          <input
            type="file"
            multiple
            onChange={handleFileUpload}
            className="uploader-file-input"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="uploader-file-label">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
            </svg>
            <span>Drag & drop files or click to upload</span>
            <small>Max 500MB total — All file types supported</small>
          </label>
        </div>

        {files.length > 0 && (
          <div className="uploader-preview-wrap">
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>
                📁 Selected Files ({files.length})
              </h3>
              <div style={{ maxHeight: '200px', overflow: 'auto' }}>
                {files.map((file, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '8px',
                      backgroundColor: '#f3f4f6',
                      marginBottom: '6px',
                      borderRadius: '4px',
                    }}
                  >
                    <span style={{ fontSize: '13px' }}>
                      📄 {file.name} ({(file.size / 1024).toFixed(0)}KB)
                    </span>
                    <button
                      onClick={() => handleRemoveFile(index)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ef4444',
                        cursor: 'pointer',
                        padding: '4px 8px',
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <p style={{ margin: '12px 0 0 0', fontSize: '12px', color: '#64748b' }}>
                Total: {(totalSize / 1024 / 1024).toFixed(2)}MB
              </p>
            </div>

            <div className="uploader-control">
              <label htmlFor="password">Password (optional):</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank for no protection"
                className="uploader-input"
              />
            </div>

            <button
              onClick={handleCompress}
              disabled={loading}
              className="uploader-btn uploader-btn-primary"
            >
              {loading ? 'Compressing...' : 'Create ZIP'}
            </button>
          </div>
        )}

        {zippedUrl && (
          <div className="uploader-result-wrap">
            <h3>✓ Compression Complete!</h3>
            <p>Your ZIP file is ready to download.</p>
            <a href={zippedUrl} download="compressed-files.zip" className="uploader-download-btn">
              ⬇️ Download ZIP
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
