'use client';
import { useState } from 'react';

export default function VideoToMP3ConverterClient() {
  const [videoUrl, setVideoUrl] = useState('');
  const [quality, setQuality] = useState('128');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = async () => {
    if (!videoUrl.trim()) {
      setError('Please enter a video URL');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      // In production, this would call a backend service
      const response = await fetch('/api/video-to-mp3', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl: videoUrl.trim(), quality: parseInt(quality) }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Conversion failed');
        return;
      }

      setResult(data.downloadUrl);
    } catch (err: any) {
      setError(err.message || 'Conversion failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div style={{ padding: '20px', backgroundColor: '#f8fafc', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Extract Audio from Video</h3>
          <p style={{ margin: '0 0 16px 0', fontSize: '12px', color: '#64748b' }}>
            Paste a video URL to extract MP3 audio. Supports YouTube, Vimeo, and direct video links.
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

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
              Audio Quality: {quality} kbps
            </label>
            <input
              type="range"
              min="64"
              max="320"
              step="32"
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              style={{ width: '100%' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
              <span>Low (64)</span>
              <span>Medium (128-192)</span>
              <span>High (256-320)</span>
            </div>
          </div>

          <button onClick={handleConvert} disabled={loading} className="jf-btn jf-btn-primary" style={{ width: '100%' }}>
            {loading ? 'Converting...' : 'Convert to MP3'}
          </button>
        </div>

        {error && (
          <div style={{ padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444', marginBottom: '16px' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {result && (
          <div style={{ padding: '16px', backgroundColor: '#d1fae5', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600, color: '#059669' }}>✓ Conversion Complete</p>
            <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: '#047857' }}>Download your MP3 audio file:</p>
            <a href={result} download className="jf-btn jf-btn-primary" style={{ display: 'inline-block' }}>
              Download MP3
            </a>
          </div>
        )}

        <div style={{ marginTop: '16px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>Supported Formats:</h4>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• MP4, WebM, MOV, AVI, MKV</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• YouTube videos (via URL)</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Output: MP3 with selected quality</p>
        </div>
      </div>
    </section>
  );
}
