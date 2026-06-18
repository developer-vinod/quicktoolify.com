'use client';

import { useState } from 'react';

export default function PodcastEditorClient() {
  const [tracks, setTracks] = useState<Array<{ id: string; name: string; url: string }>>([]);
  const [fadeIn, setFadeIn] = useState('0');
  const [fadeOut, setFadeOut] = useState('0');
  const [volume, setVolume] = useState('100');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleAddTrack = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const newTrack = {
        id: Date.now().toString(),
        name: file.name,
        url,
      };
      setTracks([...tracks, newTrack]);
      setError('');
    }
  };

  const handleRemoveTrack = (id: string) => {
    setTracks(tracks.filter((t) => t.id !== id));
  };

  const handlePublish = async () => {
    if (tracks.length === 0) {
      setError('Please add at least one audio track');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/podcast-editor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tracks: tracks.map((t) => ({ name: t.name, url: t.url })),
          fadeIn: parseInt(fadeIn),
          fadeOut: parseInt(fadeOut),
          volume: parseInt(volume),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to process podcast');
      }
    } catch (err) {
      setError('Error processing podcast. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Add Audio Tracks</h2>
          <input
            type="file"
            accept="audio/*"
            onChange={handleAddTrack}
            multiple
            className="jf-input-file"
          />
          <p style={{ marginTop: '10px', fontSize: '13px', color: '#666' }}>
            Add multiple audio files to edit together
          </p>
        </div>

        {tracks.length > 0 && (
          <div className="jf-section">
            <h2>Tracks ({tracks.length})</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {tracks.map((track, idx) => (
                <div
                  key={track.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px',
                    backgroundColor: '#f3f4f6',
                    borderRadius: '6px',
                  }}
                >
                  <div>
                    <p style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                      Track {idx + 1}: {track.name}
                    </p>
                    <audio src={track.url} controls style={{ width: '300px' }} />
                  </div>
                  <button
                    onClick={() => handleRemoveTrack(track.id)}
                    className="jf-btn jf-btn-danger"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="jf-section">
          <h2>Audio Effects</h2>
          <div className="jf-input-group">
            <label>Fade In (seconds)</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.5"
              value={fadeIn}
              onChange={(e) => setFadeIn(e.target.value)}
              className="jf-input"
            />
          </div>
          <div className="jf-input-group">
            <label>Fade Out (seconds)</label>
            <input
              type="number"
              min="0"
              max="10"
              step="0.5"
              value={fadeOut}
              onChange={(e) => setFadeOut(e.target.value)}
              className="jf-input"
            />
          </div>
          <div className="jf-input-group">
            <label>Volume (%)</label>
            <input
              type="number"
              min="0"
              max="200"
              step="10"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              className="jf-input"
            />
          </div>
        </div>

        <button onClick={handlePublish} disabled={loading || tracks.length === 0} className="jf-btn jf-btn-primary">
          {loading ? 'Processing...' : '🎙️ Export Podcast'}
        </button>

        {error && <div className="jf-error">{error}</div>}

        {result && (
          <div className="jf-result">
            <h3>✅ Podcast Exported Successfully!</h3>
            <p>Tracks Combined: {result.tracksCount}</p>
            <p>Total Duration: {result.totalDuration}s</p>
            <p>Format: MP3</p>
            <a href={result.downloadUrl} download={result.fileName} className="jf-btn jf-btn-success">
              📥 Download Podcast
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
