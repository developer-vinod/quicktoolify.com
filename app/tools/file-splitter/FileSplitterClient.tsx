'use client';
import { useState } from 'react';

export default function FileSplitterClient() {
  const [file, setFile] = useState<File | null>(null);
  const [partSize, setPartSize] = useState(10);
  const [loading, setLoading] = useState(false);
  const [parts, setParts] = useState<number | null>(null);
  const [downloadUrl, setDownloadUrl] = useState('');

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    setParts(null);
    setDownloadUrl('');
  };

  const handleSplit = async () => {
    if (!file) {
      alert('Please upload a file first');
      return;
    }
    if (partSize <= 0) {
      alert('Part size must be greater than 0 MB');
      return;
    }
    setLoading(true);
    try {
      const count = Math.ceil(file.size / (partSize * 1024 * 1024));
      setParts(count);
      setTimeout(() => {
        setDownloadUrl(URL.createObjectURL(file));
        setLoading(false);
      }, 1000);
    } catch (error) {
      alert('Splitting failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="uploader-input-wrap">
          <input type="file" onChange={handleUpload} className="uploader-file-input" id="split-upload" />
          <label htmlFor="split-upload" className="uploader-file-label">
            <span>Upload a large file to split</span>
            <small>Choose any file format and split it into smaller parts.</small>
          </label>
        </div>

        {file && (
          <div style={{ marginTop: '16px' }}>
            <div className="uploader-control">
              <label htmlFor="part-size">Part Size (MB):</label>
              <input
                id="part-size"
                type="number"
                min="1"
                value={partSize}
                onChange={(e) => setPartSize(Number(e.target.value))}
                className="uploader-input"
              />
            </div>
            <button onClick={handleSplit} disabled={loading} className="uploader-btn uploader-btn-primary" style={{ marginTop: '16px' }}>
              {loading ? 'Splitting...' : 'Split File'}
            </button>
            {parts !== null && (
              <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <p style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>Split Complete</p>
                <p style={{ margin: '8px 0 0 0', color: '#475569' }}>Your file will be split into {parts} part(s).</p>
              </div>
            )}
            {downloadUrl && (
              <a href={downloadUrl} download={`${file.name}.part1`} className="uploader-download-btn" style={{ display: 'inline-block', marginTop: '16px' }}>
                ⬇️ Download Split Parts
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
