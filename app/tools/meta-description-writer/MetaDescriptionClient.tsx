'use client';

import { useState } from 'react';

interface MetaResponse {
  success: boolean;
  metaDescription?: string;
  suggestions?: string[];
  wordCount?: number;
  model: string;
  source: string;
}

export default function MetaDescriptionClient() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [keywords, setKeywords] = useState('');
  const [response, setResponse] = useState<MetaResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!title.trim()) {
      setError('Please enter a page title');
      return;
    }

    setLoading(true);
    setError('');
    setResponse(null);

    try {
      const fetchResponse = await fetch('/api/meta-description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          content,
          keywords,
        }),
      });

      if (!fetchResponse.ok) {
        throw new Error('Failed to generate meta description');
      }

      const data = await fetchResponse.json();
      setResponse(data);
    } catch (err) {
      setError(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (response?.metaDescription) {
      navigator.clipboard.writeText(response.metaDescription);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClear = () => {
    setTitle('');
    setContent('');
    setKeywords('');
    setResponse(null);
    setError('');
  };

  const handleSample = () => {
    setTitle('The Future of AI in 2026');
    setContent('Explore how artificial intelligence is transforming industries, creating new opportunities...');
    setKeywords('AI, machine learning, technology');
  };

  return (
    <section className='uploader-section'>
      <div className='jf-wrapper'>
        {/* Toolbar */}
        <div className='jf-toolbar'>
          <div className='jf-toolbar-left'>
            <button
              className='jf-btn jf-btn-primary'
              onClick={handleGenerate}
              disabled={loading || !title.trim()}
            >
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2'>
                <path d='M12 20h9' />
                <path d='M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z' />
              </svg>
              {loading ? 'Generating...' : 'Generate Meta Description'}
            </button>
            <button className='jf-btn jf-btn-ghost' onClick={handleSample}>
              Load Sample
            </button>
          </div>
          <div className='jf-toolbar-right'>
            {title && (
              <button className='jf-btn jf-btn-ghost jf-btn-clear' onClick={handleClear}>
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className='jf-error-banner'>
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Main Layout */}
        <div className='jf-editors'>
          {/* Input */}
          <div className='jf-editor-col'>
            <div className='jf-editor-header'>
              <span className='jf-editor-label'>Page Information</span>
            </div>

            {/* Title */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px', color: '#94a3b8' }}>
                Page Title *
              </label>
              <input
                type='text'
                placeholder='e.g., Best AI Tools for 2026'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  background: '#1e293b',
                  color: '#f1f5f9',
                  fontSize: '14px',
                }}
              />
            </div>

            {/* Content */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px', color: '#94a3b8' }}>
                Page Content (optional)
              </label>
              <textarea
                placeholder='Paste page content or summary'
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{
                  width: '100%',
                  height: '100px',
                  padding: '10px 12px',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  background: '#1e293b',
                  color: '#f1f5f9',
                  fontSize: '13px',
                  fontFamily: 'inherit',
                  resize: 'vertical',
                }}
              />
            </div>

            {/* Keywords */}
            <div>
              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px', color: '#94a3b8' }}>
                Keywords (optional)
              </label>
              <input
                type='text'
                placeholder='e.g., AI, tools, 2026'
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  background: '#1e293b',
                  color: '#f1f5f9',
                  fontSize: '13px',
                }}
              />
            </div>
          </div>

          {/* Divider */}
          <div className='jf-divider'>
            <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#94a3b8' strokeWidth='2'>
              <path d='M5 12h14M12 5l7 7-7 7' />
            </svg>
          </div>

          {/* Output */}
          <div className='jf-editor-col'>
            <div className='jf-editor-header'>
              <span className='jf-editor-label'>
                {response ? 'Meta Description' : 'Result'}
                {response && (
                  <span className='jf-badge-valid'>
                    <svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='3'>
                      <polyline points='20 6 9 17 4 12' />
                    </svg>
                    Ready
                  </span>
                )}
              </span>
              {response && (
                <span style={{ fontSize: '12px', color: response.wordCount && response.wordCount <= 160 ? '#22c55e' : '#f87171' }}>
                  {response.wordCount} / 160
                </span>
              )}
            </div>

            {response ? (
              <>
                <div
                  style={{
                    padding: '12px',
                    background: '#1e293b',
                    borderRadius: '6px',
                    marginBottom: '12px',
                    border: '1px solid #334155',
                  }}
                >
                  <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>
                    <strong style={{ color: '#f1f5f9' }}>{response.metaDescription}</strong>
                  </p>
                </div>

                <button className={`jf-copy-btn ${copied ? 'jf-copy-success' : ''}`} onClick={handleCopy} style={{ width: '100%' }}>
                  {copied ? '✓ Copied!' : 'Copy to Clipboard'}
                </button>

                {response.suggestions && response.suggestions.length > 0 && (
                  <div style={{ marginTop: '12px', padding: '12px', background: '#0f172a', borderRadius: '6px', borderLeft: '3px solid #22c55e' }}>
                    <p style={{ fontSize: '12px', fontWeight: '600', color: '#cbd5e1', margin: '0 0 8px 0' }}>💡 Alternatives:</p>
                    {response.suggestions.map((alt, i) => (
                      <p key={i} style={{ fontSize: '12px', color: '#94a3b8', margin: '6px 0' }}>
                        • {alt}
                      </p>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div style={{ padding: '40px', textAlign: 'center', color: '#475569' }}>
                <p style={{ fontSize: '13px' }}>Your meta description will appear here...</p>
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        {response && (
          <div className='jf-info-row'>
            <span>✅ Generated Successfully</span>
            <span>·</span>
            <span>
              Model: <strong>{response.model}</strong>
            </span>
            <span>·</span>
            <span>
              Source: <strong>{response.source}</strong>
            </span>
          </div>
        )}

        {/* Trust */}
        <div className='uploader-trust-row'>
          <div className='uploader-trust-item'>
            <div className='uti-icon uti-green'>
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#22c55e' strokeWidth='2'>
                <rect x='3' y='3' width='18' height='18' rx='2' />
                <path d='M7 12l3 3 5-5' stroke='#22c55e' strokeWidth='2' strokeLinecap='round' />
              </svg>
            </div>
            <div>
              <p className='uti-title'>Google Compliant</p>
              <p className='uti-desc'>Follows SEO standards</p>
            </div>
          </div>
          <div className='uploader-trust-item'>
            <div className='uti-icon uti-blue'>
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#3b82f6' strokeWidth='2'>
                <path d='M13 10V3L4 14h7v7l9-11h-7z' />
              </svg>
            </div>
            <div>
              <p className='uti-title'>Boost CTR</p>
              <p className='uti-desc'>Compelling & click-worthy</p>
            </div>
          </div>
          <div className='uploader-trust-item'>
            <div className='uti-icon uti-purple'>
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#7c3aed' strokeWidth='2'>
                <circle cx='12' cy='12' r='10' />
                <path d='M12 6v6l4 2' />
              </svg>
            </div>
            <div>
              <p className='uti-title'>Instant</p>
              <p className='uti-desc'>Generated in seconds</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
