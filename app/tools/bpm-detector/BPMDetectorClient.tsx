'use client';

import { useState } from 'react';

export default function BPMDetectorClient() {
  const [audioUrl, setAudioUrl] = useState('');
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

  const handleDetectBPM = async () => {
    if (!audioUrl) {
      setError('Please upload audio file');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/bpm-detector', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioUrl,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to detect BPM');
      }
    } catch (err) {
      setError('Error analyzing audio. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getGenre = (bpm: number) => {
    if (bpm < 90) return '🎹 Slow / Ballad';
    if (bpm < 120) return '🎸 Rock / Pop';
    if (bpm < 140) return '💃 Dance / Disco';
    if (bpm < 160) return '🏃 Techno / Trance';
    return '⚡ Hardcore / Drum & Bass';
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
          <p style={{ marginTop: '10px', fontSize: '13px', color: '#666' }}>
            BPM (Beats Per Minute) detection works best with songs that have a clear beat
          </p>
        </div>

        <button onClick={handleDetectBPM} disabled={loading} className="jf-btn jf-btn-primary">
          {loading ? 'Analyzing...' : '♪ Detect BPM'}
        </button>

        {error && <div className="jf-error">{error}</div>}

        {result && (
          <div className="jf-result">
            <h3>✅ BPM Detected Successfully!</h3>
            <div style={{ backgroundColor: '#f9fafb', padding: '20px', borderRadius: '8px', marginTop: '15px', textAlign: 'center' }}>
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#ec4899' }}>
                {result.bpm}
              </div>
              <p style={{ fontSize: '18px', color: '#666', marginTop: '10px' }}>BPM</p>
            </div>
            <p style={{ marginTop: '15px', fontSize: '16px', textAlign: 'center' }}>
              {getGenre(result.bpm)}
            </p>
            <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-around', fontSize: '14px', color: '#666' }}>
              <div>
                <strong>Tempo:</strong> {result.tempo}
              </div>
              <div>
                <strong>Time Signature:</strong> {result.timeSignature}
              </div>
            </div>
            {result.confidence && (
              <p style={{ marginTop: '15px', fontSize: '13px', color: '#666' }}>
                Confidence: {(result.confidence * 100).toFixed(1)}%
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
