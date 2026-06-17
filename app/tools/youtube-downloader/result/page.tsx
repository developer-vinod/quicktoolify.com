'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Format {
  quality: string;
  filesize?: string;
  fps?: number;
  ext: string;
  url?: string;
}

interface VideoInfo {
  title: string;
  duration: number;
  thumbnail: string;
  formats: Format[];
  channelName: string;
  uploadDate: string;
}

export default function ResultPage() {
  const [videoData, setVideoData] = useState<VideoInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedFormat, setSelectedFormat] = useState<Format | null>(null);
  const router = useRouter();

  useEffect(() => {
    const data = sessionStorage.getItem('youtubeVideoData');
    if (data) {
      const parsed = JSON.parse(data);
      setVideoData(parsed);
      if (parsed.formats && parsed.formats.length > 0) {
        setSelectedFormat(parsed.formats[0]);
      }
    } else {
      router.push('/tools/youtube-downloader');
    }
    setLoading(false);
  }, [router]);

  const formatFileSize = (bytes?: string): string => {
    if (!bytes) return 'Unknown';
    const parts = bytes.split(/(\d+(?:\.\d+)?)\s*([KMG]B)/);
    return bytes;
  };

  const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    }
    return `${minutes}m ${secs}s`;
  };

  const groupedFormats = videoData?.formats.reduce((acc, fmt) => {
    const category = fmt.ext.includes('m4a') || fmt.ext === 'mp3' ? 'Audio' : 'Video';
    if (!acc[category]) acc[category] = [];
    acc[category].push(fmt);
    return acc;
  }, {} as Record<string, Format[]>) || {};

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (!videoData) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div>No video data found. <Link href="/tools/youtube-downloader">Go back</Link></div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <style>{`
        .result-container {
          max-width: 900px;
          margin: 0 auto;
        }

        .video-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          margin-bottom: 30px;
        }

        .video-thumbnail {
          position: relative;
          width: 100%;
          height: 400px;
          background: #000;
          overflow: hidden;
        }

        .video-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .play-icon {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 70px;
          height: 70px;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }

        .video-info {
          padding: 30px;
        }

        .video-title {
          font-size: 24px;
          color: #1a1a2e;
          margin: 0 0 15px 0;
          font-weight: 700;
          line-height: 1.4;
        }

        .video-meta {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 20px;
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }

        .meta-item {
          text-align: center;
        }

        .meta-label {
          font-size: 12px;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 5px;
        }

        .meta-value {
          font-size: 16px;
          color: #1a1a2e;
          font-weight: 600;
        }

        .formats-section {
          background: white;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          margin-bottom: 30px;
        }

        .section-title {
          font-size: 20px;
          color: #1a1a2e;
          margin: 0 0 20px 0;
          font-weight: 700;
        }

        .format-category {
          margin-bottom: 30px;
        }

        .format-category-title {
          font-size: 14px;
          text-transform: uppercase;
          color: #667eea;
          font-weight: 700;
          letter-spacing: 0.5px;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 2px solid #667eea;
        }

        .formats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 12px;
          margin-bottom: 20px;
        }

        .format-btn {
          padding: 12px;
          border: 2px solid #e0e0e0;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 13px;
          text-align: center;
        }

        .format-btn:hover {
          border-color: #667eea;
          background: #f0f4ff;
        }

        .format-btn.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: transparent;
        }

        .format-name {
          font-weight: 600;
          display: block;
          margin-bottom: 5px;
        }

        .format-size {
          font-size: 12px;
          color: #999;
        }

        .format-btn.active .format-size {
          color: rgba(255, 255, 255, 0.8);
        }

        .download-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 16px;
          padding: 30px;
          color: white;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          margin-bottom: 30px;
        }

        .download-section h3 {
          margin: 0 0 15px 0;
          font-size: 18px;
        }

        .download-section p {
          margin: 0 0 20px 0;
          opacity: 0.95;
          line-height: 1.6;
        }

        .download-btn {
          width: 100%;
          padding: 16px;
          background: white;
          color: #667eea;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .download-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }

        .back-btn {
          display: inline-block;
          padding: 12px 24px;
          background: white;
          color: #667eea;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          margin-bottom: 30px;
          transition: all 0.3s ease;
        }

        .back-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .warning-box {
          background: #fffaed;
          border-left: 4px solid #ffc107;
          padding: 15px;
          border-radius: 8px;
          margin-top: 20px;
          font-size: 13px;
          color: #333;
          line-height: 1.6;
        }

        @media (max-width: 640px) {
          .video-thumbnail {
            height: 250px;
          }

          .video-title {
            font-size: 20px;
          }

          .formats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .video-info {
            padding: 20px;
          }

          .formats-section {
            padding: 20px;
          }

          .download-section {
            padding: 20px;
          }
        }
      `}</style>

      <div className="result-container">
        <button
          onClick={() => window.history.back()}
          className="back-btn"
        >
          ← Download Another Video
        </button>

        <div className="video-card">
          <div className="video-thumbnail">
            <img src={videoData.thumbnail} alt={videoData.title} />
            <div className="play-icon">▶</div>
          </div>

          <div className="video-info">
            <h1 className="video-title">{videoData.title}</h1>

            <div className="video-meta">
              <div className="meta-item">
                <div className="meta-label">Duration</div>
                <div className="meta-value">{formatDuration(videoData.duration)}</div>
              </div>

              <div className="meta-item">
                <div className="meta-label">Channel</div>
                <div className="meta-value">{videoData.channelName}</div>
              </div>

              <div className="meta-item">
                <div className="meta-label">Upload Date</div>
                <div className="meta-value">{videoData.uploadDate}</div>
              </div>

              <div className="meta-item">
                <div className="meta-label">Formats</div>
                <div className="meta-value">{videoData.formats.length} options</div>
              </div>
            </div>
          </div>
        </div>

        <div className="formats-section">
          <h2 className="section-title">📥 Select Download Format</h2>

          {Object.entries(groupedFormats).map(([category, formats]) => (
            <div key={category} className="format-category">
              <div className="format-category-title">{category}</div>

              <div className="formats-grid">
                {formats.map((fmt, idx) => (
                  <button
                    key={idx}
                    className={`format-btn ${selectedFormat === fmt ? 'active' : ''}`}
                    onClick={() => setSelectedFormat(fmt)}
                  >
                    <span className="format-name">{fmt.quality || fmt.ext.toUpperCase()}</span>
                    <span className="format-size">{formatFileSize(fmt.filesize)}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="download-section">
          <h3>🚀 Ready to Download?</h3>
          <p>
            Selected format: <strong>{selectedFormat?.quality || selectedFormat?.ext.toUpperCase()}</strong>
            {selectedFormat?.filesize && ` • Size: ${selectedFormat.filesize}`}
          </p>

          <button
            className="download-btn"
            onClick={() => {
              if (selectedFormat?.url) {
                window.open(selectedFormat.url, '_blank');
              } else {
                alert('Download link not available. Please try another format.');
              }
            }}
          >
            ⬇️ Download Now
          </button>

          <div className="warning-box">
            ⚠️ <strong>Important:</strong> Respect copyright laws. Download videos only for personal use. Do not redistribute or use for commercial purposes without permission from the content creator.
          </div>
        </div>

        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '12px',
          fontSize: '13px',
          color: '#666',
          lineHeight: '1.6',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)'
        }}>
          <strong>💡 Tips:</strong><br/>
          • Use 720p-1080p for best quality<br/>
          • Use MP3 for music videos and podcasts<br/>
          • Lower resolutions download faster<br/>
          • Check file size before downloading on mobile<br/>
          • Download issues? Try a different format
        </div>
      </div>
    </div>
  );
}
