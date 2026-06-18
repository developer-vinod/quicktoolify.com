'use client';

import { useState, useRef } from 'react';

export default function AudioToTextConverterClient() {
  const [audioUrl, setAudioUrl] = useState('');
  const [language, setLanguage] = useState('en');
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

  const handleConvert = async () => {
    if (!audioUrl) {
      setError('Please upload audio file');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/audio-to-text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioUrl,
          language,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to convert audio');
      }
    } catch (err) {
      setError('Error processing audio. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result?.transcription) {
      navigator.clipboard.writeText(result.transcription);
      alert('Text copied to clipboard!');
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
          <h2>Language</h2>
          <select value={language} onChange={(e) => setLanguage(e.target.value)} className="jf-input">
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="it">Italian</option>
            <option value="pt">Portuguese</option>
            <option value="ru">Russian</option>
            <option value="ja">Japanese</option>
            <option value="zh">Chinese</option>
            <option value="hi">Hindi</option>
          </select>
        </div>

        <button onClick={handleConvert} disabled={loading} className="jf-btn jf-btn-primary">
          {loading ? 'Converting...' : '🎤 Convert to Text'}
        </button>

        {error && <div className="jf-error">{error}</div>}

        {result && (
          <div className="jf-result">
            <h3>✅ Transcription Complete!</h3>
            <div style={{ backgroundColor: '#f3f4f6', padding: '15px', borderRadius: '8px', marginTop: '15px' }}>
              <p style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                {result.transcription}
              </p>
            </div>
            <p style={{ marginTop: '10px', color: '#666', fontSize: '14px' }}>
              Words: {result.wordCount} | Duration: {result.duration}s
            </p>
            <button onClick={copyToClipboard} className="jf-btn jf-btn-success" style={{ marginTop: '10px' }}>
              📋 Copy Text
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
