'use client';
import { useEffect, useRef, useState } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// VideoAdPlayer — Floating VAST 3.0 Video Ad
// Zone: #7222297 | HilltopAds VAST
// Position: Fixed bottom-right corner, every page
// Features:
//   • Loads VAST XML → extracts MediaFile URL → plays in HTML5 <video>
//   • Skip button after 5 seconds
//   • Close (×) button always visible
//   • Muted autoplay (browser policy compliant)
//   • Reopens after 60 seconds on next page visit (sessionStorage)
//   • Mobile friendly — smaller size on mobile
// ─────────────────────────────────────────────────────────────────────────────

const VAST_URL = 'https://physicaldad.com/d.m/FGzwd-G/NMvHZYGBUw/ne-mL9IueZWUdlqkwPzTZcGyEM/j/IZyvOvTxcKt-NKz/IwyxMHj/M/w/M/Qh';
const SKIP_AFTER_SECONDS = 5;
const REOPEN_DELAY_MS = 60 * 1000; // 60 seconds

async function fetchVastUrl(vastUrl: string): Promise<string | null> {
  try {
    // Use a CORS proxy or direct fetch
    const res = await fetch(`/api/vast-proxy?url=${encodeURIComponent(vastUrl)}`);
    if (!res.ok) throw new Error('fetch failed');
    const xml = await res.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, 'text/xml');
    // Try MediaFile first
    const mediaFiles = doc.querySelectorAll('MediaFile');
    for (const mf of Array.from(mediaFiles)) {
      const url = mf.textContent?.trim();
      if (url && (url.startsWith('http') || url.startsWith('//'))) return url;
    }
    return null;
  } catch {
    return null;
  }
}

export default function VideoAdPlayer() {
  const [visible, setVisible] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [skipReady, setSkipReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Check if recently closed
    const lastClosed = sessionStorage.getItem('video_ad_closed');
    if (lastClosed && Date.now() - parseInt(lastClosed) < REOPEN_DELAY_MS) return;

    // Delay showing by 3s so page loads first
    const showTimer = setTimeout(async () => {
      const src = await fetchVastUrl(VAST_URL);
      if (src) {
        setVideoSrc(src);
        setVisible(true);
        skipTimer.current = setTimeout(() => setSkipReady(true), SKIP_AFTER_SECONDS * 1000);
      } else {
        // Fallback: show player with direct VAST URL attempt via iframe approach
        setVideoSrc('__direct__');
        setVisible(true);
        skipTimer.current = setTimeout(() => setSkipReady(true), SKIP_AFTER_SECONDS * 1000);
      }
    }, 3000);

    return () => {
      clearTimeout(showTimer);
      if (skipTimer.current) clearTimeout(skipTimer.current);
    };
  }, []);

  const handleClose = () => {
    setVisible(false);
    sessionStorage.setItem('video_ad_closed', Date.now().toString());
    if (videoRef.current) videoRef.current.pause();
    if (skipTimer.current) clearTimeout(skipTimer.current);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        zIndex: 99999,
        width: 'clamp(280px, 30vw, 360px)',
        background: '#000',
        borderRadius: '10px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.55)',
        border: '1px solid rgba(255,255,255,0.12)',
      }}
    >
      {/* Top bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '6px 10px',
        background: 'rgba(0,0,0,0.85)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span style={{ color: '#aaa', fontSize: '11px', fontFamily: 'sans-serif' }}>
          Advertisement
        </span>
        <button
          onClick={handleClose}
          style={{
            background: 'rgba(255,255,255,0.12)',
            border: 'none',
            borderRadius: '50%',
            width: '22px',
            height: '22px',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '13px',
            lineHeight: '22px',
            textAlign: 'center',
            padding: 0,
          }}
          aria-label="Close ad"
        >
          ×
        </button>
      </div>

      {/* Video area */}
      <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#111' }}>
        {videoSrc && videoSrc !== '__direct__' ? (
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted={muted}
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            onEnded={handleClose}
          />
        ) : (
          // Fallback: HilltopAds direct embed via their script
          <DirectVideoFallback />
        )}

        {/* Mute toggle */}
        <button
          onClick={() => {
            setMuted(!muted);
            if (videoRef.current) videoRef.current.muted = !muted;
          }}
          style={{
            position: 'absolute',
            bottom: '8px',
            left: '8px',
            background: 'rgba(0,0,0,0.6)',
            border: 'none',
            borderRadius: '4px',
            color: '#fff',
            fontSize: '14px',
            padding: '3px 7px',
            cursor: 'pointer',
          }}
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? '🔇' : '🔊'}
        </button>

        {/* Skip button */}
        {skipReady ? (
          <button
            onClick={handleClose}
            style={{
              position: 'absolute',
              bottom: '8px',
              right: '8px',
              background: 'rgba(0,0,0,0.75)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '4px',
              color: '#fff',
              fontSize: '12px',
              fontFamily: 'sans-serif',
              padding: '4px 10px',
              cursor: 'pointer',
            }}
          >
            Skip Ad ›
          </button>
        ) : (
          <div style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            background: 'rgba(0,0,0,0.6)',
            borderRadius: '4px',
            color: '#ddd',
            fontSize: '11px',
            fontFamily: 'sans-serif',
            padding: '4px 10px',
          }}>
            Skip in {SKIP_AFTER_SECONDS}s
          </div>
        )}
      </div>
    </div>
  );
}

// ── Fallback when VAST fetch fails ───────────────────────────────────────────
// Loads HilltopAds Video script directly — their player handles rendering
function DirectVideoFallback() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || ref.current.dataset.loaded) return;
    ref.current.dataset.loaded = 'true';

    const d = document;
    const s = d.createElement('script');
    const l = d.scripts[d.scripts.length - 1];
    s.async = true;
    (s as any).referrerPolicy = 'no-referrer-when-downgrade';
    s.src = '//untimely-hello.com/b.XMV/s/dtG/lu0GY/Wxcm/heEm/9/uMZrUQlhkuPNTJYSzaN/zygz5aOJTwYNtbNsjTMv3sOLDEk_5gNnwk';
    if (l && l.parentNode) {
      l.parentNode.insertBefore(s, l);
    } else {
      document.body.appendChild(s);
    }
  }, []);

  return (
    <div
      ref={ref}
      style={{ width: '100%', height: '100%', minHeight: '160px', background: '#000' }}
    />
  );
}
