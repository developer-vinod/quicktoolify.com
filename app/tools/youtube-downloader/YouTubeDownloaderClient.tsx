'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface VideoFormat {
  quality: string;
  filesize?: string;
  fps?: number;
  ext: string;
}

interface VideoInfo {
  title: string;
  duration: number;
  thumbnail: string;
  formats: VideoFormat[];
  channelName: string;
  uploadDate: string;
}

export default function YouTubeDownloaderClient() {
  const [videoUrl, setVideoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [videoData, setVideoData] = useState<VideoInfo | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Validate YouTube URL
  const isValidYoutubeUrl = (url: string): boolean => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube|youtu|youtube-nocookie)\.(com|be)\/\S+/gi;
    return youtubeRegex.test(url);
  };

  const handlePaste = async (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData('text');
    if (isValidYoutubeUrl(text)) {
      setVideoUrl(text);
      setError('');
    }
  };

  const handleFetch = async () => {
    if (!videoUrl.trim()) {
      setError('❌ Please enter a valid YouTube URL');
      return;
    }

    if (!isValidYoutubeUrl(videoUrl)) {
      setError('❌ Please enter a valid YouTube link (youtube.com, youtu.be, etc)');
      return;
    }

    setLoading(true);
    setError('');
    setVideoData(null);

    try {
      const response = await fetch('/api/youtube-downloader', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: videoUrl })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch video information');
      }

      setVideoData(data);
      sessionStorage.setItem('youtubeVideoData', JSON.stringify(data));
      
      // Redirect to result page after 1 second
      setTimeout(() => {
        router.push('/tools/youtube-downloader/result');
      }, 1000);

    } catch (err) {
      setError(`❌ ${err instanceof Error ? err.message : 'Error fetching video'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      handleFetch();
    }
  };

  return (
    <div className="youtube-downloader-container">
      <style>{`
        .youtube-downloader-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 40px 20px;
        }

        .yd-card {
          max-width: 600px;
          margin: 0 auto;
          background: white;
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          padding: 40px;
          animation: slideUp 0.5s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .yd-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .yd-header h2 {
          font-size: 28px;
          color: #1a1a2e;
          margin: 0 0 10px 0;
          font-weight: 700;
        }

        .yd-header p {
          color: #666;
          font-size: 14px;
          margin: 0;
        }

        .yd-input-group {
          position: relative;
          margin-bottom: 20px;
        }

        .yd-input-group input {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          font-size: 14px;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }

        .yd-input-group input:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .yd-input-group input::placeholder {
          color: #999;
        }

        .yd-paste-hint {
          font-size: 12px;
          color: #999;
          margin-top: 8px;
          text-align: center;
        }

        .yd-button {
          width: 100%;
          padding: 14px 24px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .yd-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
        }

        .yd-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .yd-button-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .yd-error {
          background: #fee;
          border-left: 4px solid #f66;
          color: #c33;
          padding: 12px 16px;
          border-radius: 6px;
          font-size: 14px;
          margin-bottom: 20px;
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .yd-features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 15px;
          margin-top: 30px;
          padding-top: 30px;
          border-top: 1px solid #eee;
        }

        .yd-feature {
          text-align: center;
          font-size: 13px;
        }

        .yd-feature-icon {
          font-size: 24px;
          margin-bottom: 8px;
        }

        .yd-feature-text {
          color: #666;
          font-weight: 500;
        }

        @media (max-width: 640px) {
          .yd-card {
            padding: 25px;
          }

          .yd-header h2 {
            font-size: 22px;
          }

          .yd-features {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <div className="yd-card">
        <div className="yd-header">
          <h2>🎬 YouTube Video Downloader</h2>
          <p>Download HD videos in MP4, WebM, and Audio formats instantly</p>
        </div>

        {error && <div className="yd-error">{error}</div>}

        <div className="yd-input-group">
          <input
            ref={inputRef}
            type="text"
            placeholder="📎 Paste YouTube URL here... (e.g., https://youtube.com/watch?v=...)"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            onPaste={handlePaste}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />
          <div className="yd-paste-hint">💡 Tip: Copy-paste URL from YouTube or drag video</div>
        </div>

        <button
          className="yd-button"
          onClick={handleFetch}
          disabled={loading}
        >
          {loading && <div className="yd-button-spinner" />}
          {loading ? 'Fetching video...' : '🚀 Download'}
        </button>

        {videoData && (
          <div style={{
            background: '#f0f7ff',
            padding: '15px',
            borderRadius: '10px',
            fontSize: '13px',
            color: '#333'
          }}>
            ✅ Video loaded: <strong>{videoData.title}</strong>
            <br />
            Redirecting to download page...
          </div>
        )}

        <div className="yd-features">
          <div className="yd-feature">
            <div className="yd-feature-icon">⚡</div>
            <div className="yd-feature-text">Super Fast</div>
          </div>
          <div className="yd-feature">
            <div className="yd-feature-icon">🔒</div>
            <div className="yd-feature-text">100% Secure</div>
          </div>
          <div className="yd-feature">
            <div className="yd-feature-icon">📱</div>
            <div className="yd-feature-text">Mobile Ready</div>
          </div>
          <div className="yd-feature">
            <div className="yd-feature-icon">✨</div>
            <div className="yd-feature-text">No Sign-up</div>
          </div>
        </div>
      </div>
    </div>
  );
}
