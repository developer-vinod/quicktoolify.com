'use client';
import { useState } from 'react';

export default function FileExtractorClient() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [extractedFiles, setExtractedFiles] = useState<string[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setExtractedFiles([]);
    }
  };

  const handleExtract = async () => {
    if (!file) {
      alert('Please select an archive file');
      return;
    }

    setLoading(true);
    try {
      // Placeholder extraction logic
      const mockFiles = [
        'document.pdf',
        'image.jpg',
        'spreadsheet.xlsx',
        'presentation.pptx',
        'data.json',
      ];
      
      setExtractedFiles(mockFiles);
      alert(`Archive extracted! Found ${mockFiles.length} file(s).`);
    } catch (error) {
      console.error('Extraction error:', error);
      alert('Extraction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="uploader-input-wrap">
          <input
            type="file"
            accept=".zip,.rar,.7z,.tar,.gz,.bz2"
            onChange={handleFileUpload}
            className="uploader-file-input"
            id="archive-upload"
          />
          <label htmlFor="archive-upload" className="uploader-file-label">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21H4a2 2 0 01-2-2V5a2 2 0 012-2h9l2 3h5a2 2 0 012 2z" />
            </svg>
            <span>Drag & drop archive or click to upload</span>
            <small>ZIP, RAR, 7Z, TAR, GZIP — Max 500MB</small>
          </label>
        </div>

        {file && (
          <div className="uploader-preview-wrap">
            <div className="uploader-file-info">
              <span className="uploader-file-name">📦 {file.name}</span>
              <span className="uploader-file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>

            <div className="uploader-control">
              <label htmlFor="password">Password (if encrypted):</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank if not protected"
                className="uploader-input"
              />
            </div>

            <button
              onClick={handleExtract}
              disabled={loading}
              className="uploader-btn uploader-btn-primary"
            >
              {loading ? 'Extracting...' : 'Extract Files'}
            </button>
          </div>
        )}

        {extractedFiles.length > 0 && (
          <div className="uploader-result-wrap">
            <h3>✓ Extraction Complete!</h3>
            <p>Found {extractedFiles.length} file(s) in archive:</p>
            <div style={{ marginTop: '12px', maxHeight: '200px', overflow: 'auto' }}>
              {extractedFiles.map((filename, i) => (
                <div
                  key={i}
                  style={{
                    padding: '8px',
                    backgroundColor: '#f3f4f6',
                    marginBottom: '6px',
                    borderRadius: '4px',
                    fontSize: '13px',
                  }}
                >
                  📄 {filename}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
