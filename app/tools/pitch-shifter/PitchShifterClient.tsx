'use client';

import { useState } from 'react';

export default function PitchShifterClient() {
  const [audioUrl, setAudioUrl] = useState('');
  const [semitones, setSemitones] = useState('0');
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

  const handlePitchShift = async () => {
    if (!audioUrl) {
      setError('Please upload audio file');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/pitch-shifter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioUrl,
          semitones: parseInt(semitones),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to shift pitch');
      }
    } catch (err) {
      setError('Error processing audio. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getPitchLabel = () => {
    const s = parseInt(semitones);
    if (s > 0) return `Higher by ${s} semitone${s !== 1 ? 's' : ''}`;
    if (s < 0) return `Lower by ${Math.abs(s)} semitone${Math.abs(s) !== 1 ? 's' : ''}`;
    return 'Same (No Change)';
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
          <h2>Pitch Adjustment (Semitones)</h2>
          <div style={{ padding: '15px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
            <input
              type="range"
              min="-12"
              max="12"
              value={semitones}
              onChange={(e) => setSemitones(e.target.value)}
              className="jf-slider"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
              <span style={{ fontSize: '12px', color: '#666' }}>-12 (Octave Down)</span>
              <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#8b5cf6' }}>
                {getPitchLabel()}
              </span>
              <span style={{ fontSize: '12px', color: '#666' }}>+12 (Octave Up)</span>
            </div>
          </div>
          <p style={{ marginTop: '10px', fontSize: '13px', color: '#666' }}>
            1 semitone = 1/12 of an octave. 12 semitones = 1 octave. 1 octave = 2x frequency.
          </p>
        </div>

        <button onClick={handlePitchShift} disabled={loading} className="jf-btn jf-btn-primary">
          {loading ? 'Shifting Pitch...' : '🎵 Shift Pitch'}
        </button>

        {error && <div className="jf-error">{error}</div>}

        {result && (
          <div className="jf-result">
            <h3>✅ Pitch Shifted Successfully!</h3>
            <p>Shift Amount: {result.semitones > 0 ? '+' : ''}{result.semitones} semitones</p>
            <p>Frequency Ratio: {result.frequencyRatio.toFixed(2)}x</p>
            <audio src={result.downloadUrl} controls style={{ width: '100%', marginTop: '15px' }} />
            <a href={result.downloadUrl} download={result.fileName} className="jf-btn jf-btn-success">
              📥 Download Shifted Audio
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
