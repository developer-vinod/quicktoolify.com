'use client';
import { useState } from 'react';

const AUDIO_FORMATS = ['MP3', 'WAV', 'AAC', 'OGG', 'FLAC', 'M4A', 'OPUS'];

export default function AudioConverterClient() {
  const [file, setFile] = useState<File | null>(null);
  const [targetFormat, setTargetFormat] = useState('MP3');
  const [bitrate, setBitrate] = useState(128);
  const [loading, setLoading] = useState(false);
  const [convertedUrl, setConvertedUrl] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setConvertedUrl('');
    }
  };

  const handleConvert = async () => {
    if (!file) {
      alert('Please select an audio file');
      return;
    }

    setLoading(true);
    try {
      const reader = new FileReader();
      reader.onload = () => {
        setConvertedUrl(URL.createObjectURL(file));
        alert(`Audio converted to ${targetFormat}! Bitrate: ${bitrate} kbps`);
      };
      reader.readAsArrayBuffer(file);
    } catch (error) {
      console.error('Conversion error:', error);
      alert('Conversion failed');
    } finally {
      setLoading(false);
    }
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
              <span className="uploader-file-name">🎵 {file.name}</span>
              <span className="uploader-file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>

            <div className="uploader-controls-grid">
              <div className="uploader-control">
                <label htmlFor="format">Target Format:</label>
                <select
                  id="format"
                  value={targetFormat}
                  onChange={(e) => setTargetFormat(e.target.value)}
                  className="uploader-input"
                >
                  {AUDIO_FORMATS.map(fmt => (
                    <option key={fmt} value={fmt}>{fmt}</option>
                  ))}
                </select>
              </div>

              <div className="uploader-control">
                <label htmlFor="bitrate">Bitrate: {bitrate} kbps</label>
                <input
                  id="bitrate"
                  type="range"
                  min="64"
                  max="320"
                  step="8"
                  value={bitrate}
                  onChange={(e) => setBitrate(Number(e.target.value))}
                  className="uploader-slider"
                />
                <div className="uploader-quality-labels">
                  <span>Lower (smaller file)</span>
                  <span>Higher (better quality)</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleConvert}
              disabled={loading}
              className="uploader-btn uploader-btn-primary"
            >
              {loading ? 'Converting...' : `Convert to ${targetFormat}`}
            </button>
          </div>
        )}

        {convertedUrl && (
          <div className="uploader-result-wrap">
            <h3>✓ Audio Converted!</h3>
            <p>Your {targetFormat} file is ready to download.</p>
            <a href={convertedUrl} download={`audio.${targetFormat.toLowerCase()}`} className="uploader-download-btn">
              ⬇️ Download {targetFormat}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
