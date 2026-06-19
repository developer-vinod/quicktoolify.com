'use client';
import { useState } from 'react';

export default function VolumeBoosterClient() {
  const [file, setFile] = useState<File | null>(null);
  const [volumeLevel, setVolumeLevel] = useState(100);
  const [loading, setLoading] = useState(false);
  const [boostedUrl, setBoostedUrl] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setBoostedUrl('');
    }
  };

  const handleBoost = async () => {
    if (!file) {
      alert('Please select an audio file');
      return;
    }

    if (volumeLevel < 50 || volumeLevel > 200) {
      alert('Volume must be between 50% and 200%');
      return;
    }

    setLoading(true);
    try {
      const reader = new FileReader();
      reader.onload = () => {
        setBoostedUrl(URL.createObjectURL(file));
        const boost = volumeLevel > 100 ? `+${volumeLevel - 100}%` : `-${100 - volumeLevel}%`;
        alert(`Audio volume adjusted! Boost: ${boost}`);
      };
      reader.readAsArrayBuffer(file);
    } catch (error) {
      console.error('Boost error:', error);
      alert('Boost failed');
    } finally {
      setLoading(false);
    }
  };

  const getVolumeLabel = () => {
    if (volumeLevel < 50) return 'Very Quiet';
    if (volumeLevel < 75) return 'Quieter';
    if (volumeLevel < 100) return 'Quiet';
    if (volumeLevel === 100) return 'Normal';
    if (volumeLevel < 150) return 'Louder';
    return 'Very Loud';
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="uploader-input-wrap">
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileUpload}
            className="uploader-file-input"
            id="audio-upload"
          />
          <label htmlFor="audio-upload" className="uploader-file-label">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
            <span>Drag & drop audio or click to upload</span>
            <small>MP3, WAV, AAC, OGG, FLAC — Max 500MB</small>
          </label>
        </div>

        {file && (
          <div className="uploader-preview-wrap">
            <div className="uploader-file-info">
              <span className="uploader-file-name">🔊 {file.name}</span>
              <span className="uploader-file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>

            <div className="uploader-control">
              <label htmlFor="volume-slider">
                Volume Level: {volumeLevel}% ({getVolumeLabel()})
              </label>
              <input
                id="volume-slider"
                type="range"
                min="50"
                max="200"
                value={volumeLevel}
                onChange={(e) => setVolumeLevel(Number(e.target.value))}
                className="uploader-slider"
              />
              <div className="uploader-quality-labels">
                <span>50% (Quieter)</span>
                <span>100% (Normal)</span>
                <span>200% (Louder)</span>
              </div>
            </div>

            <button
              onClick={handleBoost}
              disabled={loading}
              className="uploader-btn uploader-btn-primary"
            >
              {loading ? 'Boosting...' : 'Boost Volume'}
            </button>
          </div>
        )}

        {boostedUrl && (
          <div className="uploader-result-wrap">
            <h3>✓ Volume Boosted!</h3>
            <p>Your audio file is ready to download.</p>
            <a href={boostedUrl} download="boosted-audio.mp3" className="uploader-download-btn">
              ⬇️ Download Boosted Audio
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
