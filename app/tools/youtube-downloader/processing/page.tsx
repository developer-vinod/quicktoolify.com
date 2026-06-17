import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Processing Video | YouTube Downloader',
  robots: {
    index: false,
    follow: false
  }
};

export default function ProcessingPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        padding: '50px',
        borderRadius: '16px',
        textAlign: 'center',
        maxWidth: '500px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{
          width: '60px',
          height: '60px',
          margin: '0 auto 30px',
          position: 'relative'
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            border: '4px solid #e0e0e0',
            borderRadius: '50%',
            borderTopColor: '#667eea',
            animation: 'spin 0.8s linear infinite'
          }} />
          <style>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>

        <h1 style={{ color: '#1a1a2e', marginBottom: '10px', fontSize: '24px' }}>
          🎬 Processing Video
        </h1>

        <p style={{ color: '#666', fontSize: '16px', marginBottom: '20px' }}>
          Fetching video information and available formats...
        </p>

        <p style={{ color: '#999', fontSize: '14px' }}>
          This may take a few seconds depending on video length and your connection speed.
        </p>

        <div style={{
          marginTop: '30px',
          padding: '15px',
          background: '#f0f7ff',
          borderRadius: '8px',
          fontSize: '13px',
          color: '#333'
        }}>
          💡 Pro tip: You can download multiple videos by opening new tabs
        </div>
      </div>
    </div>
  );
}
