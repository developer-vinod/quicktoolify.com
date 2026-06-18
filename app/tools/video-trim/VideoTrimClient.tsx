'use client';

import { useState } from 'react';

export default function VideoTrimClient() {
  const [videoUrl, setVideoUrl] = useState('');
  const [startTime, setStartTime] = useState('0');
  const [endTime, setEndTime] = useState('10');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoUrl(url);
      setError('');
    }
  };

  const handleTrim = async () => {
    if (!videoUrl) {
      setError('Please upload video file');
      return;
    }

    if (parseFloat(endTime) <= parseFloat(startTime)) {
      setError('End time must be greater than start time');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/video-trim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl,
          startTime: parseFloat(startTime),
          endTime: parseFloat(endTime),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to trim video');
      }
    } catch (err) {
      setError('Error processing video. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Upload Video</h2>
          <input
            type="file"
            accept="video/*"
            onChange={handleVideoUpload}
            className="jf-input"
          />
          {videoUrl && <p className="jf-success">Video file loaded</p>}
        </div>

        <div className="jf-section">
          <h3>Trim Video</h3>
          <div className="jf-form-group">
            <label>Start Time (seconds):</label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="jf-input"
              placeholder="0"
            />
          </div>

          <div className="jf-form-group">
            <label>End Time (seconds):</label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="jf-input"
              placeholder="10"
            />
          </div>

          <p className="jf-info">
            Duration: {(parseFloat(endTime) - parseFloat(startTime)).toFixed(1)} seconds
          </p>
        </div>

        <button
          onClick={handleTrim}
          disabled={loading}
          className="jf-button"
        >
          {loading ? 'Trimming Video...' : 'Trim Video'}
        </button>

        {error && <p className="jf-error">{error}</p>}

        {result && (
          <div className="jf-section jf-result">
            <h3>Video Trimmed Successfully!</h3>
            <p><strong>Status:</strong> Video trimmed</p>
            <p><strong>Start Time:</strong> {result.startTime}s</p>
            <p><strong>End Time:</strong> {result.endTime}s</p>
            <p><strong>Duration:</strong> {result.duration}s</p>
            <video controls width="400" src={result.downloadUrl} className="jf-video" />
            <a href={result.downloadUrl} download={result.fileName} className="jf-download">
              Download Video
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
