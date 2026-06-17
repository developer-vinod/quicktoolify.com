'use client';

import { useState } from 'react';

interface ArticleResponse {
  success: boolean;
  article?: string;
  title?: string;
  model: string;
  category: string;
  source: string;
}

export default function ArticleGeneratorClient() {
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [tone, setTone] = useState('professional');
  const [length, setLength] = useState('medium');
  const [style, setStyle] = useState('blog');
  const [response, setResponse] = useState<ArticleResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter an article topic');
      return;
    }

    setLoading(true);
    setError('');
    setResponse(null);

    try {
      const fetchResponse = await fetch('/api/article-generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic,
          keywords,
          tone,
          length,
          style,
        }),
      });

      if (!fetchResponse.ok) {
        throw new Error('Failed to generate article');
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
    if (response?.article) {
      navigator.clipboard.writeText(response.article);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClear = () => {
    setTopic('');
    setKeywords('');
    setTone('professional');
    setLength('medium');
    setStyle('blog');
    setResponse(null);
    setError('');
  };

  const handleSample = () => {
    setTopic('The Future of AI in 2026');
    setKeywords('artificial intelligence, machine learning, technology trends');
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
              disabled={loading || !topic.trim()}
            >
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2'>
                <path d='M12 20h9' />
                <path d='M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z' />
              </svg>
              {loading ? 'Generating...' : 'Generate Article'}
            </button>
            <button className='jf-btn jf-btn-ghost' onClick={handleSample}>
              Load Sample
            </button>
          </div>
          <div className='jf-toolbar-right'>
            {topic && (
              <button className='jf-btn jf-btn-ghost jf-btn-clear' onClick={handleClear}>
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className='jf-error-banner' role='alert'>
            <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2'>
              <circle cx='12' cy='12' r='10' />
              <line x1='12' y1='8' x2='12' y2='12' />
              <line x1='12' y1='16' x2='12.01' y2='16' />
            </svg>
            <span>
              <strong>Error:</strong> {error}
            </span>
          </div>
        )}

        {/* Input Section */}
        <div className='jf-editors'>
          {/* Topic Input */}
          <div className='jf-editor-col'>
            <div className='jf-editor-header'>
              <span className='jf-editor-label'>Article Details</span>
            </div>

            {/* Topic */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px', color: '#94a3b8' }}>
                Article Topic *
              </label>
              <input
                type='text'
                placeholder='e.g., The Future of AI, Best Marketing Strategies'
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  background: '#1e293b',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                }}
              />
              {topic && <span style={{ fontSize: '12px', color: '#64748b' }}>{topic.length} chars</span>}
            </div>

            {/* Keywords */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px', color: '#94a3b8' }}>
                Keywords (comma-separated)
              </label>
              <input
                type='text'
                placeholder='e.g., AI, machine learning, technology'
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  background: '#1e293b',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            {/* Tone */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px', color: '#94a3b8' }}>
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  background: '#1e293b',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                }}
              >
                <option value='professional'>Professional</option>
                <option value='casual'>Casual</option>
                <option value='formal'>Formal</option>
                <option value='creative'>Creative</option>
              </select>
            </div>

            {/* Length */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px', color: '#94a3b8' }}>
                Article Length
              </label>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  background: '#1e293b',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                }}
              >
                <option value='short'>Short (300-500 words)</option>
                <option value='medium'>Medium (800-1200 words)</option>
                <option value='long'>Long (1500-2000 words)</option>
              </select>
            </div>

            {/* Style */}
            <div>
              <label style={{ fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px', color: '#94a3b8' }}>
                Style
              </label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #334155',
                  borderRadius: '6px',
                  background: '#1e293b',
                  color: '#f1f5f9',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                }}
              >
                <option value='blog'>Blog Post</option>
                <option value='news'>News Article</option>
                <option value='guide'>How-To Guide</option>
                <option value='listicle'>Listicle</option>
              </select>
            </div>
          </div>

          {/* Divider */}
          <div className='jf-divider'>
            <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#94a3b8' strokeWidth='2'>
              <path d='M5 12h14M12 5l7 7-7 7' />
            </svg>
          </div>

          {/* Output Column */}
          <div className='jf-editor-col'>
            <div className='jf-editor-header'>
              <span className='jf-editor-label'>
                {response ? 'Generated Article' : 'Output'}
                {response && (
                  <span className='jf-badge-valid'>
                    <svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='3'>
                      <polyline points='20 6 9 17 4 12' />
                    </svg>
                    Ready
                  </span>
                )}
              </span>
              {response && <span className='jf-char-count'>{response.article?.length || 0} chars</span>}
            </div>

            <div className='jf-output-wrap'>
              <pre className={`jf-output ${!response ? 'jf-output-empty' : ''}`}>
                {response ? (
                  <code>{response.article}</code>
                ) : (
                  <span className='jf-output-placeholder'>Your generated article will appear here...</span>
                )}
              </pre>
            </div>

            {response && (
              <button
                className={`jf-copy-btn ${copied ? 'jf-copy-success' : ''}`}
                onClick={handleCopy}
              >
                {copied ? (
                  <>
                    <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5'>
                      <polyline points='20 6 9 17 4 12' />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                      <rect x='9' y='9' width='13' height='13' rx='2' />
                      <path d='M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1' />
                    </svg>
                    Copy to Clipboard
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Info Row */}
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

        {/* Trust Badges */}
        <div className='uploader-trust-row'>
          <div className='uploader-trust-item'>
            <div className='uti-icon uti-green'>
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#16a34a' strokeWidth='2'>
                <path d='M13 2L3 14h9l-1 8 10-12h-9l1-8z' />
              </svg>
            </div>
            <div>
              <p className='uti-title'>SEO Optimized</p>
              <p className='uti-desc'>Ready for search engines</p>
            </div>
          </div>
          <div className='uploader-trust-item'>
            <div className='uti-icon uti-blue'>
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#2563eb' strokeWidth='2'>
                <path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
                <polyline points='9 12 11 14 15 10' stroke='#2563eb' strokeWidth='2' strokeLinecap='round' />
              </svg>
            </div>
            <div>
              <p className='uti-title'>100% Original</p>
              <p className='uti-desc'>Unique, plagiarism-free content</p>
            </div>
          </div>
          <div className='uploader-trust-item'>
            <div className='uti-icon uti-purple'>
              <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#7c3aed' strokeWidth='2'>
                <circle cx='12' cy='12' r='10' />
                <line x1='2' y1='12' x2='22' y2='12' />
                <path d='M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z' />
              </svg>
            </div>
            <div>
              <p className='uti-title'>Gemini Powered</p>
              <p className='uti-desc'>AI-powered writing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
