'use client';
import { useState } from 'react';

export default function MP4ConverterClient() {
  const [sourceFormat, setSourceFormat] = useState('avi');
  const [targetFormat, setTargetFormat] = useState('mp4');
  const [videoUrl, setVideoUrl] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formats = ['MP4', 'WebM', 'MOV', 'AVI', 'MKV', 'FLV'];

  const handleConvert = async () => {
    if (!videoUrl.trim()) {
      setError('Please enter a video URL');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('/api/mp4-converter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoUrl: videoUrl.trim(),
          sourceFormat: sourceFormat.toUpperCase(),
          targetFormat: targetFormat.toUpperCase(),
        }),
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
          <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Convert Video Formats</h3>
          <p style={{ margin: '0 0 16px 0', fontSize: '12px', color: '#64748b' }}>
            Convert between multiple video formats instantly. Supports MP4, WebM, MOV, AVI, MKV, and FLV.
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
              placeholder="https://example.com/video.avi"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
                From Format
              </label>
              <select
                value={sourceFormat}
                onChange={(e) => setSourceFormat(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #cbd5e1',
                  fontSize: '12px',
                }}
              >
                {formats.map((fmt) => (
                  <option key={fmt} value={fmt.toLowerCase()}>
                    {fmt}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginBottom: '8px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
                To Format
              </label>
              <select
                value={targetFormat}
                onChange={(e) => setTargetFormat(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #cbd5e1',
                  fontSize: '12px',
                }}
              >
                {formats.map((fmt) => (
                  <option key={fmt} value={fmt.toLowerCase()}>
                    {fmt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button onClick={handleConvert} disabled={loading} className="jf-btn jf-btn-primary" style={{ width: '100%' }}>
            {loading ? 'Converting...' : 'Convert Video'}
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
            <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: '#047857' }}>
              Download your {targetFormat.toUpperCase()} file:
            </p>
            <a href={result} download className="jf-btn jf-btn-primary" style={{ display: 'inline-block' }}>
              Download Video
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
