
'use client';

import { useState, useRef } from 'react';
import { share } from '@/lib/sharing';

interface MonetizationResult {
  type: 'video' | 'channel';
  title: string;
  isMonetized: boolean;
  monetizationDetails?: {
    hasAds?: boolean;
    isInYPP?: boolean;
    hasSponsors?: boolean;
    hasMerch?: boolean;
    hasSuperChat?: boolean;
    hasChannelMemberships?: boolean;
  };
  advertiserFriendlyScore?: 'excellent' | 'good' | 'fair' | 'poor';
  reasons?: string[];
  tips?: string[];
  thumbnail?: string;
  channelName?: string;
  subscribers?: string;
}

export default function YouTubeMonetizationCheckerClient() {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<MonetizationResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Validate YouTube URL
  const isValidYoutubeUrl = (url: string): boolean => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube|youtu|youtube-nocookie)\.(com|be)\/\S+/gi;
    return youtubeRegex.test(url);
  };

  const handlePaste = async (e: React.ClipboardEvent) => {
    const text = e.clipboardData.getData('text');
    if (isValidYoutubeUrl(text)) {
      setYoutubeUrl(text);
      setError('');
    }
  };

  const handleCheck = async () => {
    if (!youtubeUrl.trim()) {
      setError('❌ Please enter a valid YouTube URL');
      return;
    }

    if (!isValidYoutubeUrl(youtubeUrl)) {
      setError('❌ Please enter a valid YouTube link (youtube.com, youtu.be, etc)');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      // Simulate API call for demonstration (in real use, you'd connect to a real API)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock result - in real use, replace with actual API response
      const mockResult: MonetizationResult = {
        type: Math.random() > 0.5 ? 'video' : 'channel',
        title: 'Sample YouTube Video Title',
        isMonetized: Math.random() > 0.3,
        monetizationDetails: {
          hasAds: Math.random() > 0.3,
          isInYPP: Math.random() > 0.3,
          hasSponsors: Math.random() > 0.6,
          hasMerch: Math.random() > 0.7,
          hasSuperChat: Math.random() > 0.6,
          hasChannelMemberships: Math.random() > 0.7
        },
        advertiserFriendlyScore: ['excellent', 'good', 'fair', 'poor'][Math.floor(Math.random() * 4)] as any,
        reasons: [
          'Channel is part of YouTube Partner Program',
          'Video meets advertiser-friendly guidelines',
          'No copyright strikes detected'
        ],
        tips: [
          'Consistently upload original content',
          'Follow YouTube community guidelines',
          'Build your audience to 1000+ subscribers',
          'Reach 4000 watch hours in the last 12 months'
        ],
        thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
        channelName: 'Sample Channel',
        subscribers: '1.2M'
      };

      setResult(mockResult);

    } catch (err) {
      setError(`❌ ${err instanceof Error ? err.message : 'Error checking monetization status'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      handleCheck();
    }
  };

  const getScoreColor = (score?: string) => {
    switch(score) {
      case 'excellent': return 'text-green-600 bg-green-100';
      case 'good': return 'text-blue-600 bg-blue-100';
      case 'fair': return 'text-yellow-600 bg-yellow-100';
      case 'poor': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getScoreText = (score?: string) => {
    switch(score) {
      case 'excellent': return 'Excellent';
      case 'good': return 'Good';
      case 'fair': return 'Fair';
      case 'poor': return 'Poor';
      default: return 'N/A';
    }
  };

  return (
    <div className="yt-monetization-checker-container">
      <style>{`
        .yt-monetization-checker-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
          padding: 40px 20px;
        }

        .ymc-card {
          max-width: 700px;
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

        .ymc-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .ymc-header h2 {
          font-size: 28px;
          color: #1a1a2e;
          margin: 0 0 10px 0;
          font-weight: 700;
        }

        .ymc-header p {
          color: #666;
          font-size: 14px;
          margin: 0;
        }

        .ymc-input-group {
          position: relative;
          margin-bottom: 20px;
        }

        .ymc-input-group input {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          font-size: 14px;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }

        .ymc-input-group input:focus {
          outline: none;
          border-color: #f59e0b;
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1);
        }

        .ymc-input-group input::placeholder {
          color: #999;
        }

        .ymc-paste-hint {
          font-size: 12px;
          color: #999;
          margin-top: 8px;
          text-align: center;
        }

        .ymc-button {
          width: 100%;
          padding: 14px 24px;
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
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

        .ymc-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(245, 158, 11, 0.3);
        }

        .ymc-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .ymc-button-spinner {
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

        .ymc-error {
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

        .ymc-result-card {
          background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
          border-radius: 16px;
          padding: 30px;
          border: 2px solid #f59e0b;
        }

        .ymc-status-badge {
          display: inline-block;
          padding: 8px 20px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .status-monetized {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
        }

        .status-not-monetized {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
        }

        .ymc-thumbnail {
          width: 100%;
          max-width: 400px;
          border-radius: 12px;
          margin: 0 auto 20px auto;
          display: block;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .ymc-details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin: 20px 0;
        }

        .ymc-detail-item {
          background: white;
          padding: 15px;
          border-radius: 10px;
          border-left: 4px solid #f59e0b;
        }

        .ymc-detail-item span:first-child {
          display: block;
          font-size: 12px;
          color: #666;
          font-weight: 500;
          margin-bottom: 4px;
        }

        .ymc-detail-item span:last-child {
          font-size: 15px;
          color: #1a1a2e;
          font-weight: 600;
        }

        .ymc-list {
          margin: 10px 0;
        }

        .ymc-list h4 {
          font-size: 14px;
          color: #1a1a2e;
          margin-bottom: 10px;
          font-weight: 600;
        }

        .ymc-list ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .ymc-list li {
          padding: 8px 0;
          padding-left: 20px;
          position: relative;
          color: #4b5563;
          font-size: 14px;
        }

        .ymc-list li:before {
          content: "•";
          position: absolute;
          left: 0;
          color: #f59e0b;
          font-weight: bold;
        }

        .ymc-features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 15px;
          margin-top: 30px;
          padding-top: 30px;
          border-top: 1px solid #eee;
        }

        .ymc-feature {
          text-align: center;
          font-size: 13px;
        }

        .ymc-feature-icon {
          font-size: 24px;
          margin-bottom: 8px;
        }

        .ymc-feature-text {
          color: #666;
          font-weight: 500;
        }

        @media (max-width: 640px) {
          .ymc-card {
            padding: 25px;
          }

          .ymc-header h2 {
            font-size: 22px;
          }

          .ymc-features {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <div className="ymc-card">
        <div className="ymc-header">
          <h2>💰 YouTube Monetization Checker</h2>
          <p>Check if YouTube videos or channels are monetized instantly</p>
        </div>

        {error && <div className="ymc-error">{error}</div>}

        <div className="ymc-input-group">
          <input
            ref={inputRef}
            type="text"
            placeholder="📎 Paste YouTube video or channel URL here..."
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            onPaste={handlePaste}
            onKeyPress={handleKeyPress}
            disabled={loading}
          />
          <div className="ymc-paste-hint">💡 Tip: Copy-paste video or channel URL from YouTube</div>
        </div>

        <button
          className="ymc-button"
          onClick={handleCheck}
          disabled={loading}
        >
          {loading && <div className="ymc-button-spinner" />}
          {loading ? 'Checking status...' : '🔍 Check Monetization Status'}
        </button>

        {result && (
          <div className="ymc-result-card" style={{ animation: 'slideUp 0.5s ease-out' }}>
            <div className={`ymc-status-badge ${result.isMonetized ? 'status-monetized' : 'status-not-monetized'}`}>
              {result.isMonetized ? '✅ Monetized' : '❌ Not Monetized'}
            </div>

            {result.thumbnail && (
              <img src={result.thumbnail} alt="YouTube Thumbnail" className="ymc-thumbnail" />
            )}

            <h3 style={{ margin: '0 0 10px 0', color: '#1a1a2e' }}>{result.title}</h3>
            {result.channelName && (
              <p style={{ color: '#4b5563', margin: '0 0 15px 0', fontSize: '14px' }}>
                Channel: <strong>{result.channelName}</strong>
                {result.subscribers && ` • ${result.subscribers} subscribers`}
              </p>
            )}

            {result.advertiserFriendlyScore && (
              <div style={{
                display: 'inline-block',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: '600',
                marginBottom: '15px'
              }} className={getScoreColor(result.advertiserFriendlyScore)}>
                Advertiser-Friendly Score: {getScoreText(result.advertiserFriendlyScore)}
              </div>
            )}

            {result.monetizationDetails && (
              <div className="ymc-details-grid">
                {result.monetizationDetails.hasAds !== undefined && (
                  <div className="ymc-detail-item">
                    <span>Ads Enabled</span>
                    <span>{result.monetizationDetails.hasAds ? '✅ Yes' : '❌ No'}</span>
                  </div>
                )}
                {result.monetizationDetails.isInYPP !== undefined && (
                  <div className="ymc-detail-item">
                    <span>YouTube Partner Program</span>
                    <span>{result.monetizationDetails.isInYPP ? '✅ Yes' : '❌ No'}</span>
                  </div>
                )}
                {result.monetizationDetails.hasSponsors !== undefined && (
                  <div className="ymc-detail-item">
                    <span>Sponsorships</span>
                    <span>{result.monetizationDetails.hasSponsors ? '✅ Yes' : '❌ No'}</span>
                  </div>
                )}
                {result.monetizationDetails.hasMerch !== undefined && (
                  <div className="ymc-detail-item">
                    <span>Merch Shelf</span>
                    <span>{result.monetizationDetails.hasMerch ? '✅ Yes' : '❌ No'}</span>
                  </div>
                )}
                {result.monetizationDetails.hasSuperChat !== undefined && (
                  <div className="ymc-detail-item">
                    <span>Super Chat</span>
                    <span>{result.monetizationDetails.hasSuperChat ? '✅ Yes' : '❌ No'}</span>
                  </div>
                )}
                {result.monetizationDetails.hasChannelMemberships !== undefined && (
                  <div className="ymc-detail-item">
                    <span>Channel Memberships</span>
                    <span>{result.monetizationDetails.hasChannelMemberships ? '✅ Yes' : '❌ No'}</span>
                  </div>
                )}
              </div>
            )}

            {result.reasons && result.reasons.length > 0 && (
              <div className="ymc-list">
                <h4>📋 Key Findings:</h4>
                <ul>
                  {result.reasons.map((reason, idx) => (
                    <li key={idx}>{reason}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.tips && result.tips.length > 0 && (
              <div className="ymc-list">
                <h4>💡 Tips to Improve Monetization:</h4>
                <ul>
                  {result.tips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
              <button
                onClick={() => share({
                  title: 'YouTube Monetization Checker',
                  text: `Check out the monetization status for "${result.title}"!`,
                  url: window.location.href
                })}
                style={{
                  flex: 1,
                  padding: '10px 20px',
                  border: '2px solid #f59e0b',
                  background: 'white',
                  color: '#f59e0b',
                  borderRadius: '10px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                🔗 Share Result
              </button>
              <button
                onClick={() => { setResult(null); setYoutubeUrl(''); }}
                style={{
                  flex: 1,
                  padding: '10px 20px',
                  border: '2px solid #6b7280',
                  background: 'white',
                  color: '#6b7280',
                  borderRadius: '10px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                🔄 Check Another
              </button>
            </div>
          </div>
        )}

        <div className="ymc-features">
          <div className="ymc-feature">
            <div className="ymc-feature-icon">⚡</div>
            <div className="ymc-feature-text">Instant Results</div>
          </div>
          <div className="ymc-feature">
            <div className="ymc-feature-icon">🔒</div>
            <div className="ymc-feature-text">100% Secure</div>
          </div>
          <div className="ymc-feature">
            <div className="ymc-feature-icon">📱</div>
            <div className="ymc-feature-text">Mobile Ready</div>
          </div>
          <div className="ymc-feature">
            <div className="ymc-feature-icon">✨</div>
            <div className="ymc-feature-text">No Sign-up</div>
          </div>
        </div>
      </div>
    </div>
  );
}
