'use client';

import { useState, useRef } from 'react';

export default function MP3CutterClient() {
  const [audioUrl, setAudioUrl] = useState('');
  const [startTime, setStartTime] = useState('0');
  const [endTime, setEndTime] = useState('60');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [duration, setDuration] = useState(0);

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
      setError('');
    }
  };

  const handleDurationChange = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
      setEndTime(Math.min(60, Math.floor(audioRef.current.duration)).toString());
    }
  };

  const handleCutAudio = async () => {
    if (!audioUrl || !startTime || !endTime) {
      setError('Please upload audio and set time range');
      return;
    }

    if (parseInt(startTime) >= parseInt(endTime)) {
      setError('Start time must be less than end time');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/mp3-cutter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioUrl,
          startTime: parseInt(startTime),
          endTime: parseInt(endTime),
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to cut audio');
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
          <h2>Audio File</h2>
          <input
            type="file"
            accept="audio/*"
            onChange={handleAudioUpload}
            className="jf-input-file"
          />
          {audioUrl && (
            <audio
              ref={audioRef}
              src={audioUrl}
              onLoadedMetadata={handleDurationChange}
              controls
              className="jf-audio-player"
            />
          )}
          {duration > 0 && (
            <p className="jf-text-sm" style={{ marginTop: '10px', color: '#666' }}>
              Duration: {Math.floor(duration)}s
            </p>
          )}
        </div>

        <div className="jf-section">
          <h2>Edit Range (Seconds)</h2>
          <div className="jf-input-group">
            <label>Start Time</label>
            <input
              type="number"
              min="0"
              max={duration ? Math.floor(duration) : 999}
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="jf-input"
            />
          </div>
          <div className="jf-input-group">
            <label>End Time</label>
            <input
              type="number"
              min="0"
              max={duration ? Math.floor(duration) : 999}
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="jf-input"
            />
          </div>
          <p className="jf-text-sm" style={{ marginTop: '10px', color: '#666' }}>
            Cutting: {startTime}s - {endTime}s ({parseInt(endTime) - parseInt(startTime)}s)
          </p>
        </div>

        <button onClick={handleCutAudio} disabled={loading} className="jf-btn jf-btn-primary">
          {loading ? 'Cutting Audio...' : '✂️ Cut Audio'}
        </button>

        {error && <div className="jf-error">{error}</div>}

        {result && (
          <div className="jf-result">
            <h3>✅ Audio Cut Successfully!</h3>
            <p>Duration: {result.newDuration}s</p>
            <p>Format: MP3</p>
            <a href={result.downloadUrl} download={result.fileName} className="jf-btn jf-btn-success">
              📥 Download Cut Audio
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
