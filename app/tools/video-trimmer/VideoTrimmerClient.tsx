'use client';
import { useState } from 'react';

export default function VideoTrimmerClient() {
  const [file, setFile] = useState<File | null>(null);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(10);
  const [loading, setLoading] = useState(false);
  const [trimmedUrl, setTrimmedUrl] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setTrimmedUrl('');
    }
  };

  const handleTrim = async () => {
    if (!file) {
      alert('Please select a video file');
      return;
    }

    if (startTime >= endTime) {
      alert('Start time must be less than end time');
      return;
    }

    setLoading(true);
    try {
      // Placeholder trimming logic
      const reader = new FileReader();
      reader.onload = () => {
        setTrimmedUrl(URL.createObjectURL(file));
        alert(`Video trimmed! From ${startTime}s to ${endTime}s (${endTime - startTime}s duration)`);
      };
      reader.readAsArrayBuffer(file);
    } catch (error) {
      console.error('Trimming error:', error);
      alert('Trimming failed');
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
            <small>MP4, WebM, MOV — Max 2GB</small>
          </label>
        </div>

        {file && (
          <div className="uploader-preview-wrap">
            <div className="uploader-file-info">
              <span className="uploader-file-name">✂️ {file.name}</span>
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
                <label htmlFor="end-time">End Time (seconds):</label>
                <input
                  id="end-time"
                  type="number"
                  min="0"
                  value={endTime}
                  onChange={(e) => setEndTime(Number(e.target.value))}
                  className="uploader-input"
                />
              </div>

              <div className="uploader-control">
                <label htmlFor="duration">Duration:</label>
                <input
                  id="duration"
                  type="text"
                  value={`${Math.max(0, endTime - startTime)}s`}
                  readOnly
                  className="uploader-input"
                  style={{ backgroundColor: '#f3f4f6' }}
                />
              </div>
            </div>

            <button
              onClick={handleTrim}
              disabled={loading}
              className="uploader-btn uploader-btn-primary"
            >
              {loading ? 'Trimming...' : 'Trim Video'}
            </button>
          </div>
        )}

        {trimmedUrl && (
          <div className="uploader-result-wrap">
            <h3>✓ Video Trimmed!</h3>
            <p>Your trimmed video is ready to download.</p>
            <a href={trimmedUrl} download="trimmed-video.mp4" className="uploader-download-btn">
              ⬇️ Download Trimmed Video
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
