'use client';
import { useState } from 'react';

export default function VideoWatermarkRemoverClient() {
  const [videoUrl, setVideoUrl] = useState('');
  const [watermarkArea, setWatermarkArea] = useState('corners');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRemove = async () => {
    if (!videoUrl.trim()) {
      setError('Please enter a video URL');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('/api/video-watermark-remover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl: videoUrl.trim(),
          watermarkArea,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Watermark removal failed');
        return;
      }

      setResult(data.downloadUrl);
    } catch (err: any) {
      setError(err.message || 'Watermark removal failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div style={{ padding: '20px', backgroundColor: '#f8fafc', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Remove Video Watermarks</h3>
          <p style={{ margin: '0 0 16px 0', fontSize: '12px', color: '#64748b' }}>
            Remove watermarks, logos, and text overlays from videos. Supports corner and center watermarks.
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
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: 600 }}>
              Watermark Location
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {['corners', 'center', 'top', 'bottom'].map((area) => (
                <label key={area} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="watermark"
                    value={area}
                    checked={watermarkArea === area}
                    onChange={(e) => setWatermarkArea(e.target.value)}
                  />
                  <span style={{ fontSize: '12px', textTransform: 'capitalize' }}>{area}</span>
                </label>
              ))}
            </div>
          </div>

          <button onClick={handleRemove} disabled={loading} className="jf-btn jf-btn-primary" style={{ width: '100%' }}>
            {loading ? 'Processing...' : 'Remove Watermark'}
          </button>
        </div>

        {error && (
          <div style={{ padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444', marginBottom: '16px' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {result && (
          <div style={{ padding: '16px', backgroundColor: '#d1fae5', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600, color: '#059669' }}>✓ Watermark Removed</p>
            <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: '#047857' }}>Download your clean video:</p>
            <a href={result} download className="jf-btn jf-btn-primary" style={{ display: 'inline-block' }}>
              Download Video
            </a>
          </div>
        )}

        <div style={{ marginTop: '16px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>Removal Methods:</h4>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Inpainting technology fills removed areas naturally</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Maintains video quality and frame consistency</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Works with static and moving watermarks</p>
        </div>
      </div>
    </section>
  );
}
