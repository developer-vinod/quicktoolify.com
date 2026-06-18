'use client';

import { useState } from 'react';

export default function LyricFinderClient() {
  const [songTitle, setSongTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);

  const handleSearch = async () => {
    if (!songTitle || !artist) {
      setError('Please enter both song title and artist name');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/lyric-finder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          songTitle,
          artist,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Lyrics not found');
      }
    } catch (err) {
      setError('Error searching for lyrics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result?.lyrics) {
      navigator.clipboard.writeText(`${result.title} - ${result.artist}\n\n${result.lyrics}`);
      alert('Lyrics copied to clipboard!');
    }
  };

  return (
    <div className="jf-wrapper">
      <div className="jf-container">
        <div className="jf-section">
          <h2>Search Song Lyrics</h2>
          <div className="jf-input-group">
            <label>Song Title</label>
            <input
              type="text"
              placeholder="e.g., Bohemian Rhapsody"
              value={songTitle}
              onChange={(e) => setSongTitle(e.target.value)}
              className="jf-input"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <div className="jf-input-group">
            <label>Artist Name</label>
            <input
              type="text"
              placeholder="e.g., Queen"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              className="jf-input"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
        </div>

        <button onClick={handleSearch} disabled={loading} className="jf-btn jf-btn-primary">
          {loading ? 'Searching...' : '🔍 Find Lyrics'}
        </button>

        {error && <div className="jf-error">{error}</div>}

        {result && (
          <div className="jf-result">
            <h3>{result.title}</h3>
            <p style={{ color: '#666', marginBottom: '15px' }}>by {result.artist}</p>
            <div style={{ backgroundColor: '#f3f4f6', padding: '20px', borderRadius: '8px', maxHeight: '400px', overflowY: 'auto' }}>
              <p style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', lineHeight: '1.8' }}>
                {result.lyrics}
              </p>
            </div>
            <p style={{ marginTop: '15px', fontSize: '13px', color: '#666' }}>
              Source: {result.source || 'Music Database'}
            </p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button onClick={copyToClipboard} className="jf-btn jf-btn-success">
                📋 Copy Lyrics
              </button>
              {result.downloadUrl && (
                <a href={result.downloadUrl} download="lyrics.txt" className="jf-btn jf-btn-info">
                  📥 Download
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
