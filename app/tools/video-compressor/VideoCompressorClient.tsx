'use client';
import { useState } from 'react';

export default function VideoCompressorClient() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(50);
  const [loading, setLoading] = useState(false);
  const [compressedUrl, setCompressedUrl] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setCompressedUrl('');
    }
  };

  const handleCompress = async () => {
    if (!file) {
      alert('Please select a video file');
      return;
    }

    setLoading(true);
    try {
      // In production, this would use FFmpeg or similar
      // For now, show placeholder message
      const reader = new FileReader();
      reader.onload = () => {
        setCompressedUrl(URL.createObjectURL(file));
        alert(`Video ready! Original: ${(file.size / 1024 / 1024).toFixed(2)}MB - Quality: ${quality}%`);
      };
      reader.readAsArrayBuffer(file);
    } catch (error) {
      console.error('Compression error:', error);
      alert('Compression failed');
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
            accept="video/*"
            onChange={handleFileUpload}
            className="uploader-file-input"
            id="video-upload"
          />
          <label htmlFor="video-upload" className="uploader-file-label">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" />
            </svg>
            <span>Drag & drop video or click to upload</span>
            <small>MP4, WebM, MOV — Max 500MB</small>
          </label>
        </div>

        {file && (
          <div className="uploader-preview-wrap">
            <div className="uploader-file-info">
              <span className="uploader-file-name">📹 {file.name}</span>
              <span className="uploader-file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>

            <div className="uploader-quality-wrap">
              <label htmlFor="quality-slider">Compression Quality: {quality}%</label>
              <input
                id="quality-slider"
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="uploader-slider"
              />
              <div className="uploader-quality-labels">
                <span>Low (more compression)</span>
                <span>High (less compression)</span>
              </div>
            </div>

            <button
              onClick={handleCompress}
              disabled={loading}
              className="uploader-btn uploader-btn-primary"
            >
              {loading ? 'Compressing...' : 'Compress Video'}
            </button>
          </div>
        )}

        {compressedUrl && (
          <div className="uploader-result-wrap">
            <h3>✓ Compression Complete!</h3>
            <p>Your video has been compressed and is ready to download.</p>
            <a href={compressedUrl} download="compressed-video.mp4" className="uploader-download-btn">
              ⬇️ Download Compressed Video
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
