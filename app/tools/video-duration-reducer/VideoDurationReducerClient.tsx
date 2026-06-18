'use client';
import { useState } from 'react';

export default function VideoDurationReducerClient() {
  const [videoDuration, setVideoDuration] = useState('300');
  const [reduction, setReduction] = useState('25');
  const [videoUrl, setVideoUrl] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const newDuration = Math.round(parseInt(videoDuration) * (1 - parseInt(reduction) / 100));

  const handleCompress = async () => {
    if (!videoUrl.trim()) {
      setError('Please enter a video URL');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('/api/video-duration-reducer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl: videoUrl.trim(),
          originalDuration: parseInt(videoDuration),
          reductionPercent: parseInt(reduction),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Compression failed');
        return;
      }

      setResult(data.downloadUrl);
    } catch (err: any) {
      setError(err.message || 'Compression failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div style={{ padding: '20px', backgroundColor: '#f8fafc', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Compress Video Duration</h3>
          <p style={{ margin: '0 0 16px 0', fontSize: '12px', color: '#64748b' }}>
            Reduce video length by trimming or speeding up. Perfect for making shorter clips or highlights.
          </p>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
              Video URL
            </label>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="jf-input"
              placeholder="https://example.com/video.mp4"
            />
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
              Current Duration: {videoDuration} seconds ({Math.floor(parseInt(videoDuration) / 60)}m {parseInt(videoDuration) % 60}s)
            </label>
            <input
              type="number"
              value={videoDuration}
              onChange={(e) => setVideoDuration(e.target.value)}
              className="jf-input"
              placeholder="Duration in seconds"
              min="1"
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
              Reduction: {reduction}% ({newDuration}s total)
            </label>
            <input
              type="range"
              min="10"
              max="90"
              step="5"
              value={reduction}
              onChange={(e) => setReduction(e.target.value)}
              style={{ width: '100%' }}
            />
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
              New length: {Math.floor(newDuration / 60)}m {newDuration % 60}s
            </div>
          </div>

          <button onClick={handleCompress} disabled={loading} className="jf-btn jf-btn-primary" style={{ width: '100%' }}>
            {loading ? 'Compressing...' : 'Compress Video'}
          </button>
        </div>

        {error && (
          <div style={{ padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444', marginBottom: '16px' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {result && (
          <div style={{ padding: '16px', backgroundColor: '#d1fae5', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600, color: '#059669' }}>✓ Compression Complete</p>
            <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: '#047857' }}>Download your compressed video:</p>
            <a href={result} download className="jf-btn jf-btn-primary" style={{ display: 'inline-block' }}>
              Download Video
            </a>
          </div>
        )}

        <div style={{ marginTop: '16px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>Compression Methods:</h4>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Trim unnecessary parts from start/end</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Speed up playback (maintain audio pitch)</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Skip frames for shorter duration</p>
        </div>
      </div>
    </section>
  );
}
