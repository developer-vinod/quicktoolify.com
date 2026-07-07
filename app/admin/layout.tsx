'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showCode, setShowCode] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('admin_authed');
    if (stored === '1') setAuthed(true);
    setChecking(false);
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: accessCode }),
      });
      const data = await res.json();
      if (data.success) {
        sessionStorage.setItem('admin_authed', '1');
        setAuthed(true);
      } else {
        setError('Invalid access code. Please try again.');
      }
    } catch {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('admin_authed');
    setAuthed(false);
  }

  if (checking) {
    return (
      <div style={{ minHeight: '100vh', background: '#0a0a0f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: 48, height: 48,
            border: '3px solid rgba(99,102,241,0.2)',
            borderTopColor: '#6366f1',
            borderRadius: '50%',
            animation: 'spin 0.7s linear infinite',
          }} />
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem', letterSpacing: '0.1em' }}>LOADING</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } } * { box-sizing: border-box; }`}</style>
      </div>
    );
  }

  if (!authed) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#0a0a0f',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}>

        {/* Ambient glow blobs */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', width: 500, height: 500, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 65%)',
            top: '-100px', left: '-100px', filter: 'blur(60px)',
          }} />
          <div style={{
            position: 'absolute', width: 600, height: 600, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 65%)',
            bottom: '-150px', right: '-100px', filter: 'blur(80px)',
          }} />
          <div style={{
            position: 'absolute', width: 300, height: 300, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 65%)',
            top: '40%', left: '55%', filter: 'blur(60px)',
          }} />
        </div>

        {/* Grid pattern overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', width: '100%', maxWidth: 460 }}>

          {/* Top badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.25)',
              borderRadius: 999, padding: '6px 14px',
              fontSize: '0.72rem', fontWeight: 600,
              color: 'rgba(165,166,246,0.9)',
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e', display: 'inline-block' }} />
              Secure Admin Portal
            </span>
          </div>

          {/* Main Card */}
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 28,
            padding: '2.75rem 2.25rem',
            boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03) inset',
          }}>

            {/* Logo */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 32 }}>
              <div style={{
                width: 80, height: 80, borderRadius: 22,
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #9333ea 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 12px 40px rgba(79,70,229,0.45), 0 0 0 1px rgba(255,255,255,0.1) inset',
                marginBottom: 18,
              }}>
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="white" strokeWidth="0"/>
                </svg>
              </div>
              <h1 style={{
                color: '#fff', fontSize: '1.75rem', fontWeight: 800,
                margin: '0 0 4px', letterSpacing: '-0.03em',
                background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.75) 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                QuickToolify
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.82rem', margin: 0, letterSpacing: '0.02em' }}>
                Admin Control Center
              </p>
            </div>

            {/* Stats row */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 28,
            }}>
              {[
                { label: 'Tools', value: '240+' },
                { label: 'Live', value: '100%' },
                { label: 'Users', value: '1M+' },
              ].map((s) => (
                <div key={s.label} style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 12, padding: '10px 8px', textAlign: 'center',
                }}>
                  <div style={{ color: '#a5b4fc', fontSize: '1rem', fontWeight: 700 }}>{s.value}</div>
                  <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.68rem', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24,
            }}>
              <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
              <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Sign In</span>
              <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.07)' }} />
            </div>

            {/* Form */}
            <form onSubmit={handleLogin}>
              <label style={{
                display: 'block', fontSize: '0.73rem', fontWeight: 600,
                color: 'rgba(255,255,255,0.45)', marginBottom: 8,
                letterSpacing: '0.07em', textTransform: 'uppercase',
              }}>
                Access Code
              </label>
              <div style={{ position: 'relative', marginBottom: error ? 12 : 20 }}>
                <span style={{
                  position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
                  color: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center',
                }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  type={showCode ? 'text' : 'password'}
                  value={accessCode}
                  onChange={(e) => { setAccessCode(e.target.value); setError(''); }}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  style={{
                    width: '100%',
                    paddingLeft: 42, paddingRight: 44, paddingTop: 13, paddingBottom: 13,
                    background: 'rgba(255,255,255,0.05)',
                    border: `1.5px solid ${error ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)'}`,
                    borderRadius: 13, color: '#fff', fontSize: '0.92rem',
                    outline: 'none', transition: 'all 0.2s', letterSpacing: '0.05em',
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = 'rgba(99,102,241,0.6)';
                    e.target.style.background = 'rgba(99,102,241,0.07)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.12)';
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = error ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.1)';
                    e.target.style.background = 'rgba(255,255,255,0.05)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowCode(!showCode)}
                  style={{
                    position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(255,255,255,0.25)', padding: 4,
                    display: 'flex', alignItems: 'center',
                  }}
                  tabIndex={-1}
                >
                  {showCode ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>

              {/* Error */}
              {error && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 9,
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  borderRadius: 11, padding: '10px 13px', marginBottom: 16,
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" style={{ flexShrink: 0 }}>
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <p style={{ color: '#f87171', fontSize: '0.82rem', margin: 0 }}>{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !accessCode.trim()}
                style={{
                  width: '100%', padding: '14px',
                  background: loading || !accessCode.trim()
                    ? 'rgba(79,70,229,0.25)'
                    : 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #9333ea 100%)',
                  border: 'none', borderRadius: 13,
                  color: loading || !accessCode.trim() ? 'rgba(255,255,255,0.3)' : '#fff',
                  fontSize: '0.95rem', fontWeight: 700,
                  cursor: loading || !accessCode.trim() ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: loading || !accessCode.trim() ? 'none' : '0 6px 24px rgba(79,70,229,0.4)',
                  letterSpacing: '0.02em',
                  position: 'relative', overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  if (!loading && accessCode.trim()) {
                    (e.target as HTMLButtonElement).style.boxShadow = '0 8px 32px rgba(79,70,229,0.55)';
                    (e.target as HTMLButtonElement).style.transform = 'translateY(-1px)';
                  }
                }}
                onMouseLeave={e => {
                  (e.target as HTMLButtonElement).style.boxShadow = '0 6px 24px rgba(79,70,229,0.4)';
                  (e.target as HTMLButtonElement).style.transform = 'translateY(0)';
                }}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                    <svg style={{ animation: 'spin 0.7s linear infinite', flexShrink: 0 }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                    </svg>
                    Verifying...
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    Access Dashboard
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                )}
              </button>
            </form>

            {/* Footer */}
            <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <p style={{ color: 'rgba(255,255,255,0.18)', fontSize: '0.72rem', margin: 0 }}>
                256-bit encrypted · Authorized access only
              </p>
            </div>
          </div>

          {/* Bottom note */}
          <p style={{ color: 'rgba(255,255,255,0.15)', fontSize: '0.7rem', textAlign: 'center', marginTop: 20, letterSpacing: '0.03em' }}>
            QuickToolify.com · Admin v2.0 · {new Date().getFullYear()}
          </p>
        </div>

        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          * { box-sizing: border-box; }
          input::placeholder { color: rgba(255,255,255,0.2); }
          input:-webkit-autofill {
            -webkit-box-shadow: 0 0 0 30px rgba(79,70,229,0.1) inset !important;
            -webkit-text-fill-color: #fff !important;
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
      <div style={{
        background: '#0f0f15',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '10px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.88rem', fontWeight: 700 }}>QuickToolify Admin</span>
          <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: '0.75rem' }}>|</span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)',
            borderRadius: 999, padding: '2px 9px',
            color: '#4ade80', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.05em',
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 5px #22c55e', display: 'inline-block' }} />
            LIVE
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a href="/" target="_blank" style={{
            color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem',
            textDecoration: 'none', padding: '5px 10px',
            borderRadius: 7, transition: 'all 0.15s',
          }}
          onMouseEnter={e => (e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.8)'}
          onMouseLeave={e => (e.target as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.4)'}
          >
            ↗ View Site
          </a>
          <button
            onClick={handleLogout}
            style={{
              fontSize: '0.78rem',
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.2)',
              color: '#f87171', padding: '5px 12px',
              borderRadius: 7, cursor: 'pointer', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { (e.target as HTMLButtonElement).style.background = 'rgba(239,68,68,0.2)'; }}
            onMouseLeave={e => { (e.target as HTMLButtonElement).style.background = 'rgba(239,68,68,0.1)'; }}
          >
            Logout
          </button>
        </div>
      </div>
      {children}
    </>
  );
}
