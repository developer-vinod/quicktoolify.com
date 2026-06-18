'use client';

import { useState } from 'react';

export default function NoiseRemoverClient() {
  const [audioUrl, setAudioUrl] = useState('');
  const [intensity, setIntensity] = useState('50');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
      setError('');
    }
  };

  const handleRemoveNoise = async () => {
    if (!audioUrl) {
      setError('Please upload audio file');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/noise-remover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioUrl,
          intensity: parseInt(intensity),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to remove noise');
      }
    } catch (err) {
      setError('Error processing audio. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const intensityLabel = () => {
    const i = parseInt(intensity);
    if (i < 25) return 'Light';
    if (i < 50) return 'Moderate';
    if (i < 75) return 'Heavy';
    return 'Maximum';
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Upload Audio</h2>
          <input
            type="file"
            accept="audio/*"
            onChange={handleAudioUpload}
            className="jf-input-file"
          />
          {audioUrl && (
            <audio src={audioUrl} controls className="jf-audio-player" />
          )}
        </div>

        <div className="jf-section">
          <h2>Noise Reduction Intensity</h2>
          <div style={{ padding: '15px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
            <input
              type="range"
              min="0"
              max="100"
              value={intensity}
              onChange={(e) => setIntensity(e.target.value)}
              className="jf-slider"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
              <span style={{ fontSize: '12px', color: '#666' }}>0% (None)</span>
              <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#ec4899' }}>
                {intensity}% - {intensityLabel()}
              </span>
              <span style={{ fontSize: '12px', color: '#666' }}>100% (Maximum)</span>
            </div>
          </div>
          <p style={{ marginTop: '10px', fontSize: '13px', color: '#666' }}>
            Higher values remove more background noise but may affect audio quality
          </p>
        </div>

        <button onClick={handleRemoveNoise} disabled={loading} className="jf-btn jf-btn-primary">
          {loading ? 'Removing Noise...' : '🔇 Remove Noise'}
        </button>

        {error && <div className="jf-error">{error}</div>}

        {result && (
          <div className="jf-result">
            <h3>✅ Noise Removed Successfully!</h3>
            <p>Intensity Applied: {result.intensity}%</p>
            <p>Noise Reduction: {result.noiseReduction}dB</p>
            <audio src={result.downloadUrl} controls style={{ width: '100%', marginTop: '15px' }} />
            <a href={result.downloadUrl} download={result.fileName} className="jf-btn jf-btn-success">
              📥 Download Clean Audio
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
