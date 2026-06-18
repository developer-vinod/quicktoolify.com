'use client';

import { useState } from 'react';

export default function VoiceModulatorClient() {
  const [audioUrl, setAudioUrl] = useState('');
  const [voiceType, setVoiceType] = useState('deep');
  const [pitch, setPitch] = useState('0');
  const [speed, setSpeed] = useState('1.0');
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

  const handleModulate = async () => {
    if (!audioUrl) {
      setError('Please upload audio file');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/voice-modulator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioUrl,
          voiceType,
          pitch: parseInt(pitch),
          speed: parseFloat(speed),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to modulate voice');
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
          <h3>Voice Settings</h3>
          <div className="jf-form-group">
            <label>Voice Type:</label>
            <select
              value={voiceType}
              onChange={(e) => setVoiceType(e.target.value)}
              className="jf-input"
            >
              <option value="deep">Deep</option>
              <option value="high">High</option>
              <option value="robotic">Robotic</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </div>

          <div className="jf-form-group">
            <label>Pitch (-12 to +12):</label>
            <input
              type="range"
              min="-12"
              max="12"
              value={pitch}
              onChange={(e) => setPitch(e.target.value)}
              className="jf-input"
            />
            <span>{pitch} semitones</span>
          </div>

          <div className="jf-form-group">
            <label>Speed (0.5x to 2x):</label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={speed}
              onChange={(e) => setSpeed(e.target.value)}
              className="jf-input"
            />
            <span>{speed}x</span>
          </div>
        </div>

        <button
          onClick={handleModulate}
          disabled={loading}
          className="jf-button"
        >
          {loading ? 'Processing...' : 'Modulate Voice'}
        </button>

        {error && <p className="jf-error">{error}</p>}

        {result && (
          <div className="jf-section jf-result">
            <h3>Voice Modulation Complete!</h3>
            <p><strong>Voice Type:</strong> {result.voiceType}</p>
            <p><strong>Pitch:</strong> {result.pitch} semitones</p>
            <p><strong>Speed:</strong> {result.speed}x</p>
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
