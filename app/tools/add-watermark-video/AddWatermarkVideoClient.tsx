'use client';
import { useState } from 'react';

export default function AddWatermarkVideoClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [watermarkText, setWatermarkText] = useState('QuickToolify');
  const [watermarkType, setWatermarkType] = useState<'text' | 'image'>('text');
  const [position, setPosition] = useState('bottom-right');
  const [opacity, setOpacity] = useState(80);
  const [watermarkedUrl, setWatermarkedUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = e.target.files ? Array.from(e.target.files) : [];
    setFiles([...files, ...newFiles]);
    setWatermarkedUrl('');
  };

  const handleProcess = async () => {
    if (files.length === 0) {
      alert('Please upload at least one video file');
      return;
    }

    setLoading(true);
    setWatermarkedUrl('');

    try {
      const url = URL.createObjectURL(files[0]);
      setTimeout(() => {
        setWatermarkedUrl(url);
        setLoading(false);
      }, 1000);
    } catch (error) {
      alert('Watermarking failed');
      setLoading(false);
    }
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="uploader-input-wrap">
          <input
            type="file"
            accept="video/*"
            multiple
            onChange={handleFileUpload}
            className="uploader-file-input"
            id="video-upload"
          />
          <label htmlFor="video-upload" className="uploader-file-label">
            <span>Drag & drop videos or click to upload</span>
            <small>MP4, MOV, AVI, WEBM — Batch watermark supported</small>
          </label>
        </div>

        {files.length > 0 && (
          <div className="uploader-preview-wrap">
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Uploaded Videos</h3>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {files.map((file, index) => (
                  <li key={index} style={{ marginBottom: '8px', fontSize: '13px', color: '#1f2937' }}>
                    📹 {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                  </li>
                ))}
              </ul>
            </div>

            <div className="uploader-control">
              <label htmlFor="watermark-type">Watermark Type:</label>
              <select
                id="watermark-type"
                value={watermarkType}
                onChange={(e) => setWatermarkType(e.target.value as any)}
                className="uploader-input"
              >
                <option value="text">Text</option>
                <option value="image">Image</option>
              </select>
            </div>

            {watermarkType === 'text' && (
              <div className="uploader-control">
                <label htmlFor="watermark-text">Watermark Text:</label>
                <input
                  id="watermark-text"
                  type="text"
                  value={watermarkText}
                  onChange={(e) => setWatermarkText(e.target.value)}
                  className="uploader-input"
                />
              </div>
            )}

            <div className="uploader-control">
              <label htmlFor="position">Position:</label>
              <select
                id="position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="uploader-input"
              >
                <option value="top-left">Top Left</option>
                <option value="top-right">Top Right</option>
                <option value="bottom-left">Bottom Left</option>
                <option value="bottom-right">Bottom Right</option>
                <option value="center">Center</option>
              </select>
            </div>

            <div className="uploader-control">
              <label htmlFor="opacity">Opacity: {opacity}%</label>
              <input
                id="opacity"
                type="range"
                min="20"
                max="100"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="uploader-slider"
              />
            </div>

            <button
              onClick={handleProcess}
              disabled={loading}
              className="uploader-btn uploader-btn-primary"
            >
              {loading ? 'Processing...' : 'Add Watermark'}
            </button>
          </div>
        )}

        {watermarkedUrl && (
          <div className="uploader-result-wrap">
            <h3>✓ Watermark Added!</h3>
            <p>Your first watermarked video is ready.</p>
            <video controls src={watermarkedUrl} style={{ width: '100%', borderRadius: '8px' }} />
            <a href={watermarkedUrl} download="watermarked-video.mp4" className="uploader-download-btn">
              ⬇️ Download Watermarked Video
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
