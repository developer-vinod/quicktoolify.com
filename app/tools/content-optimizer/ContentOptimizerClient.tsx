'use client';

import { useState } from 'react';

interface OptimizeResponse {
  success: boolean;
  optimizedContent?: string;
  improvements?: string[];
  model: string;
  category: string;
  source: string;
}

export default function ContentOptimizerClient() {
  const [content, setContent] = useState('');
  const [focusArea, setFocusArea] = useState('engagement');
  const [keywords, setKeywords] = useState('');
  const [response, setResponse] = useState<OptimizeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleOptimize = async () => {
    if (!content.trim() || content.length < 50) {
      setError('Please enter content (at least 50 characters)');
      return;
    }

    setLoading(true);
    setError('');
    setResponse(null);

    try {
      const fetchResponse = await fetch('/api/content-optimize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content,
          focusArea,
          includeKeywords: keywords,
        }),
      });

      if (!fetchResponse.ok) {
        throw new Error('Failed to optimize content');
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
    if (response?.optimizedContent) {
      navigator.clipboard.writeText(response.optimizedContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClear = () => {
    setContent('');
    setFocusArea('engagement');
    setKeywords('');
    setResponse(null);
    setError('');
  };

  const handleSample = () => {
    setContent(
      'Content optimization is important. It helps with engagement. People like better content. It also helps with SEO. You should optimize your content. This makes it better. Optimization takes time. But it is worth it.'
    );
  };

  return (
    <section className='uploader-section'>
      <div className='jf-wrapper'>
        {/* Toolbar */}
        <div className='jf-toolbar'>
          <div className='jf-toolbar-left'>
            <button
              className='jf-btn jf-btn-primary'
              onClick={handleOptimize}
              disabled={loading || !content.trim()}
            >
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2'>
                <circle cx='12' cy='12' r='10' />
                <path d='M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01' />
              </svg>
              {loading ? 'Optimizing...' : 'Optimize Content'}
            </button>
            <button className='jf-btn jf-btn-ghost' onClick={handleSample}>
              Load Sample
            </button>
          </div>
          <div className='jf-toolbar-right'>
            {content && (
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
              <span className='jf-editor-label'>Your Content</span>
              {content && <span className='jf-char-count'>{content.length} chars</span>}
            </div>
            <textarea
              className='jf-textarea'
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder='Paste your content here (at least 50 characters)'
              spellCheck={false}
            />

            {/* Options */}
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #334155' }}>
              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '8px', color: '#94a3b8' }}>
                Focus Area
              </label>
              <select
                value={focusArea}
                onChange={(e) => setFocusArea(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  border: '1px solid #334155',
                  borderRadius: '4px',
                  background: '#1e293b',
                  color: '#f1f5f9',
                  fontSize: '13px',
                  marginBottom: '12px',
                }}
              >
                <option value='engagement'>Engagement</option>
                <option value='seo'>SEO</option>
                <option value='readability'>Readability</option>
              </select>

              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '8px', color: '#94a3b8' }}>
                Keywords (optional)
              </label>
              <input
                type='text'
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder='e.g., optimization, SEO'
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  border: '1px solid #334155',
                  borderRadius: '4px',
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
                {response ? 'Optimized Content' : 'Result'}
                {response && (
                  <span className='jf-badge-valid'>
                    <svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='3'>
                      <polyline points='20 6 9 17 4 12' />
                    </svg>
                    Ready
                  </span>
                )}
              </span>
              {response && <span className='jf-char-count'>{response.optimizedContent?.length || 0} chars</span>}
            </div>

            <div className='jf-output-wrap'>
              <pre className={`jf-output ${!response ? 'jf-output-empty' : ''}`}>
                {response ? (
                  <code>{response.optimizedContent}</code>
                ) : (
                  <span className='jf-output-placeholder'>Your optimized content will appear here...</span>
                )}
              </pre>
            </div>

            {response && (
              <button className={`jf-copy-btn ${copied ? 'jf-copy-success' : ''}`} onClick={handleCopy}>
                {copied ? '✓ Copied!' : 'Copy to Clipboard'}
              </button>
            )}
          </div>
        </div>

        {/* Improvements */}
        {response?.improvements && response.improvements.length > 0 && (
          <div style={{ marginTop: '20px', padding: '16px', background: '#1e293b', borderRadius: '8px', borderLeft: '4px solid #0284c7' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#f1f5f9' }}>📊 Improvements Made:</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {response.improvements.map((imp, i) => (
                <li key={i} style={{ fontSize: '13px', marginBottom: '8px', color: '#cbd5e1' }}>
                  {imp}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Info Row */}
        {response && (
          <div className='jf-info-row'>
            <span>✅ Optimized Successfully</span>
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
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#16a34a' strokeWidth='2'>
                <path d='M13 2L3 14h9l-1 8 10-12h-9l1-8z' />
              </svg>
            </div>
            <div>
              <p className='uti-title'>Instant Results</p>
              <p className='uti-desc'>Optimized in seconds</p>
            </div>
          </div>
          <div className='uploader-trust-item'>
            <div className='uti-icon uti-blue'>
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#0284c7' strokeWidth='2'>
                <path d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
              </svg>
            </div>
            <div>
              <p className='uti-title'>Quality Guaranteed</p>
              <p className='uti-desc'>Professional optimization</p>
            </div>
          </div>
          <div className='uploader-trust-item'>
            <div className='uti-icon uti-purple'>
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#7c3aed' strokeWidth='2'>
                <path d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm0 0h12' />
              </svg>
            </div>
            <div>
              <p className='uti-title'>100% Free</p>
              <p className='uti-desc'>No limits, forever free</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
