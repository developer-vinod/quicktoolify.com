'use client';

import { useState } from 'react';

export default function VideoReverserClient() {
  const [videoUrl, setVideoUrl] = useState('');
  const [reverseAudio, setReverseAudio] = useState(true);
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

  const handleReverse = async () => {
    if (!videoUrl) {
      setError('Please upload video file');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/video-reverser', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl,
          reverseAudio,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to reverse video');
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
          <h3>Reversal Options</h3>
          <div className="jf-form-group">
            <label>
              <input
                type="checkbox"
                checked={reverseAudio}
                onChange={(e) => setReverseAudio(e.target.checked)}
              />
              Also Reverse Audio
            </label>
          </div>
        </div>

        <button
          onClick={handleReverse}
          disabled={loading}
          className="jf-button"
        >
          {loading ? 'Reversing Video...' : 'Reverse Video'}
        </button>

        {error && <p className="jf-error">{error}</p>}

        {result && (
          <div className="jf-section jf-result">
            <h3>Video Reversed Successfully!</h3>
            <p><strong>Status:</strong> Video reversed</p>
            {result.reverseAudio && <p><strong>Audio:</strong> Also reversed</p>}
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
