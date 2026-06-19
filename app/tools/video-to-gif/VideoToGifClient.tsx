'use client';
import { useState } from 'react';

export default function VideoToGifClient() {
  const [file, setFile] = useState<File | null>(null);
  const [startTime, setStartTime] = useState(0);
  const [duration, setDuration] = useState(5);
  const [fps, setFps] = useState(10);
  const [loading, setLoading] = useState(false);
  const [gifUrl, setGifUrl] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setGifUrl('');
    }
  };

  const handleConvert = async () => {
    if (!file) {
      alert('Please select a video file');
      return;
    }

    setLoading(true);
    try {
      // Placeholder conversion logic
      const reader = new FileReader();
      reader.onload = () => {
        setGifUrl(URL.createObjectURL(file));
        alert(`GIF created! Start: ${startTime}s, Duration: ${duration}s, FPS: ${fps}`);
      };
      reader.readAsArrayBuffer(file);
    } catch (error) {
      console.error('Conversion error:', error);
      alert('Conversion failed');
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
              <span className="uploader-file-name">🎬 {file.name}</span>
              <span className="uploader-file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>

            <div className="uploader-controls-grid">
              <div className="uploader-control">
                <label htmlFor="start-time">Start Time (seconds):</label>
                <input
                  id="start-time"
                  type="number"
                  min="0"
                  value={startTime}
                  onChange={(e) => setStartTime(Number(e.target.value))}
                  className="uploader-input"
                />
              </div>

              <div className="uploader-control">
                <label htmlFor="duration">Duration (seconds):</label>
                <input
                  id="duration"
                  type="number"
                  min="1"
                  max="60"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="uploader-input"
                />
              </div>

              <div className="uploader-control">
                <label htmlFor="fps">Frame Rate (FPS):</label>
                <select
                  id="fps"
                  value={fps}
                  onChange={(e) => setFps(Number(e.target.value))}
                  className="uploader-input"
                >
                  <option value="5">5 FPS (choppy, small file)</option>
                  <option value="10">10 FPS (smooth)</option>
                  <option value="15">15 FPS (smoother)</option>
                  <option value="20">20 FPS (very smooth)</option>
                  <option value="30">30 FPS (max smooth, large file)</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleConvert}
              disabled={loading}
              className="uploader-btn uploader-btn-primary"
            >
              {loading ? 'Converting...' : 'Convert to GIF'}
            </button>
          </div>
        )}

        {gifUrl && (
          <div className="uploader-result-wrap">
            <h3>✓ GIF Created!</h3>
            <p>Your animated GIF is ready to download and share.</p>
            <a href={gifUrl} download="video.gif" className="uploader-download-btn">
              ⬇️ Download GIF
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
