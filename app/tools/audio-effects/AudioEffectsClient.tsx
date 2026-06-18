'use client';

import { useState } from 'react';

export default function AudioEffectsClient() {
  const [audioUrl, setAudioUrl] = useState('');
  const [effectType, setEffectType] = useState('reverb');
  const [intensity, setIntensity] = useState('5');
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

  const handleApplyEffect = async () => {
    if (!audioUrl) {
      setError('Please upload audio file');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/audio-effects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioUrl,
          effectType,
          intensity: parseInt(intensity),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to apply audio effect');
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
            className="jf-input"
          />
          {audioUrl && <p className="jf-success">Audio file loaded</p>}
        </div>

        <div className="jf-section">
          <h3>Effect Settings</h3>
          <div className="jf-form-group">
            <label>Effect Type:</label>
            <select
              value={effectType}
              onChange={(e) => setEffectType(e.target.value)}
              className="jf-input"
            >
              <option value="reverb">Reverb</option>
              <option value="echo">Echo</option>
              <option value="distortion">Distortion</option>
              <option value="delay">Delay</option>
              <option value="flanger">Flanger</option>
            </select>
          </div>

          <div className="jf-form-group">
            <label>Intensity (1-10):</label>
            <input
              type="range"
              min="1"
              max="10"
              value={intensity}
              onChange={(e) => setIntensity(e.target.value)}
              className="jf-input"
            />
            <span>{intensity}</span>
          </div>
        </div>

        <button
          onClick={handleApplyEffect}
          disabled={loading}
          className="jf-button"
        >
          {loading ? 'Applying Effect...' : 'Apply Audio Effect'}
        </button>

        {error && <p className="jf-error">{error}</p>}

        {result && (
          <div className="jf-section jf-result">
            <h3>Effect Applied Successfully!</h3>
            <p><strong>Effect:</strong> {result.effectName}</p>
            <p><strong>Intensity:</strong> {result.intensity}/10</p>
            <audio controls src={result.downloadUrl} className="jf-audio" />
            <a href={result.downloadUrl} download={result.fileName} className="jf-download">
              Download Audio
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
