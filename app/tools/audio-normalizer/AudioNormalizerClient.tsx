'use client';

import { useState } from 'react';

export default function AudioNormalizerClient() {
  const [audioUrl, setAudioUrl] = useState('');
  const [targetLevel, setTargetLevel] = useState('-3');
  const [loudness, setLoudness] = useState('LUFS_16');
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

  const handleNormalize = async () => {
    if (!audioUrl) {
      setError('Please upload audio file');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/audio-normalizer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioUrl,
          targetLevel: parseInt(targetLevel),
          loudnessStandard: loudness,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to normalize audio');
      }
    } catch (err) {
      setError('Error processing audio. Please try again.');
    } finally {
      setLoading(false);
    }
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
          <h2>Normalization Settings</h2>
          <div className="jf-input-group">
            <label>Loudness Standard</label>
            <select value={loudness} onChange={(e) => setLoudness(e.target.value)} className="jf-input">
              <option value="LUFS_16">YouTube / Streaming (LUFS -16)</option>
              <option value="LUFS_14">Broadcast (LUFS -14)</option>
              <option value="LUFS_23">Podcast (LUFS -23)</option>
              <option value="LUFS_18">Music (LUFS -18)</option>
              <option value="RMS_20">RMS -20dB (Legacy)</option>
            </select>
          </div>
          <div className="jf-input-group">
            <label>Target Level (dB)</label>
            <input
              type="number"
              min="-20"
              max="0"
              step="1"
              value={targetLevel}
              onChange={(e) => setTargetLevel(e.target.value)}
              className="jf-input"
            />
            <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
              Standard recommendation: -3dB to -0dB for no clipping
            </p>
          </div>
        </div>

        <button onClick={handleNormalize} disabled={loading} className="jf-btn jf-btn-primary">
          {loading ? 'Normalizing...' : '📊 Normalize Audio'}
        </button>

        {error && <div className="jf-error">{error}</div>}

        {result && (
          <div className="jf-result">
            <h3>✅ Audio Normalized Successfully!</h3>
            <p>Standard: {result.standard}</p>
            <p>Target Level: {result.targetLevel}dB</p>
            <p>Adjustment: {result.adjustment > 0 ? '+' : ''}{result.adjustment}dB</p>
            <audio src={result.downloadUrl} controls style={{ width: '100%', marginTop: '15px' }} />
            <a href={result.downloadUrl} download={result.fileName} className="jf-btn jf-btn-success">
              📥 Download Normalized Audio
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
