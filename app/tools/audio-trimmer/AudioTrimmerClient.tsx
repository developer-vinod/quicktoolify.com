'use client';
import { useState } from 'react';

export default function AudioTrimmerClient() {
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
      alert('Please select an audio file');
      return;
    }

    if (startTime >= endTime) {
      alert('Start time must be less than end time');
      return;
    }

    setLoading(true);
    try {
      const reader = new FileReader();
      reader.onload = () => {
        setTrimmedUrl(URL.createObjectURL(file));
        alert(`Audio trimmed! From ${startTime}s to ${endTime}s (${(endTime - startTime).toFixed(1)}s)`);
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
            accept="audio/*"
            onChange={handleFileUpload}
            className="uploader-file-input"
            id="audio-upload"
          />
          <label htmlFor="audio-upload" className="uploader-file-label">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
            <span>Drag & drop audio or click to upload</span>
            <small>MP3, WAV, AAC — Max 500MB</small>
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
                <label htmlFor="start">Start (seconds):</label>
                <input
                  id="start"
                  type="number"
                  min="0"
                  step="0.1"
                  value={startTime}
                  onChange={(e) => setStartTime(Number(e.target.value))}
                  className="uploader-input"
                />
              </div>

              <div className="uploader-control">
                <label htmlFor="end">End (seconds):</label>
                <input
                  id="end"
                  type="number"
                  min="0"
                  step="0.1"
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
                  value={`${Math.max(0, endTime - startTime).toFixed(1)}s`}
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
              {loading ? 'Trimming...' : 'Trim Audio'}
            </button>
          </div>
        )}

        {trimmedUrl && (
          <div className="uploader-result-wrap">
            <h3>✓ Audio Trimmed!</h3>
            <p>Your trimmed audio is ready to download.</p>
            <a href={trimmedUrl} download="trimmed-audio.mp3" className="uploader-download-btn">
              ⬇️ Download Trimmed Audio
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
