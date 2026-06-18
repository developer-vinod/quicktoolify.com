'use client';
import { useState } from 'react';

export default function GIFToVideoConverterClient() {
  const [gifUrl, setGifUrl] = useState('');
  const [frameRate, setFrameRate] = useState('24');
  const [videoFormat, setVideoFormat] = useState('mp4');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = async () => {
    if (!gifUrl.trim()) {
      setError('Please enter a GIF URL');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('/api/gif-to-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          gifUrl: gifUrl.trim(),
          frameRate: parseInt(frameRate),
          videoFormat,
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
          <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Convert GIF to Video</h3>
          <p style={{ margin: '0 0 16px 0', fontSize: '12px', color: '#64748b' }}>
            Convert animated GIFs to video formats. Reduce file size and improve playback compatibility.
          </p>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
              GIF URL
            </label>
            <input
              type="url"
              value={gifUrl}
              onChange={(e) => setGifUrl(e.target.value)}
              className="jf-input"
              placeholder="https://example.com/animation.gif"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
                Frame Rate: {frameRate} fps
              </label>
              <input
                type="range"
                min="12"
                max="60"
                step="6"
                value={frameRate}
                onChange={(e) => setFrameRate(e.target.value)}
                style={{ width: '100%' }}
              />
              <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                {frameRate} frames per second
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
                Output Format
              </label>
              <select
                value={videoFormat}
                onChange={(e) => setVideoFormat(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #cbd5e1',
                  fontSize: '12px',
                }}
              >
                <option value="mp4">MP4 (H.264)</option>
                <option value="webm">WebM (VP9)</option>
                <option value="mov">MOV (QuickTime)</option>
              </select>
            </div>
          </div>

          <button onClick={handleConvert} disabled={loading} className="jf-btn jf-btn-primary" style={{ width: '100%' }}>
            {loading ? 'Converting...' : 'Convert to Video'}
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
              Download your {videoFormat.toUpperCase()} video:
            </p>
            <a href={result} download className="jf-btn jf-btn-primary" style={{ display: 'inline-block' }}>
              Download Video
            </a>
          </div>
        )}

        <div style={{ marginTop: '16px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>Benefits of GIF to Video:</h4>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• 80-90% smaller file size than GIF</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Better compatibility with browsers and devices</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Adjustable frame rate for smooth playback</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Support for multiple video formats</p>
        </div>
      </div>
    </section>
  );
}
