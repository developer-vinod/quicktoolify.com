'use client';

import { useState } from 'react';

interface GeneratedResponse {
  code: string;
  model: string;
  category: string;
  reason: string;
  language: string;
  source: string;
}

export default function CodeGeneratorClient() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<GeneratedResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please describe the code you need');
      return;
    }

    setLoading(true);
    setError('');
    setResponse(null);

    try {
      const fetchResponse = await fetch('/api/code-generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!fetchResponse.ok) {
        throw new Error('Failed to generate code');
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
    if (response?.code) {
      navigator.clipboard.writeText(response.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClear = () => {
    setPrompt('');
    setResponse(null);
    setError('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleGenerate();
    }
  };

  const handleSample = () => {
    setPrompt('React form component with name, email, and submit button');
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        {/* Toolbar */}
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button
              className="jf-btn jf-btn-primary"
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              {loading ? 'Generating...' : 'Generate Code'}
            </button>
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>
              Load Sample
            </button>
          </div>
          <div className="jf-toolbar-right">
            {prompt && (
              <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="jf-error-banner" role="alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>
              <strong>Error:</strong> {error}
            </span>
          </div>
        )}

        {/* Editors Layout */}
        <div className="jf-editors">
          {/* Input Column */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">What Code Do You Need?</span>
              {prompt && <span className="jf-char-count">{prompt.length} chars</span>}
            </div>
            <textarea
              className="jf-textarea"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={`Examples:\n• React form component\n• TypeScript function\n• API route with validation\n• Debug fetch error\n• Database query`}
              spellCheck={false}
              autoComplete="off"
              aria-label="Code description input"
            />
          </div>

          {/* Divider */}
          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          {/* Output Column */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">
                {response ? 'Generated Code' : 'Output'}
                {response && (
                  <span className="jf-badge-valid">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Ready
                  </span>
                )}
              </span>
              {response && <span className="jf-char-count">{response.code.length} chars</span>}
            </div>

            <div className="jf-output-wrap">
              <pre className={`jf-output ${!response ? 'jf-output-empty' : ''}`}>
                {response ? (
                  <code>{response.code}</code>
                ) : (
                  <span className="jf-output-placeholder">Your generated code will appear here...</span>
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
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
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
          <div className="jf-info-row">
            <span>✅ Generated Successfully</span>
            <span>·</span>
            <span>
              Model: <strong className="capitalize">{response.model}</strong>
            </span>
            <span>·</span>
            <span>
              Category: <strong>{response.category}</strong>
            </span>
            {response.source && (
              <>
                <span>·</span>
                <span>
                  Source: <strong>{response.source}</strong>
                </span>
              </>
            )}
          </div>
        )}

        {/* Trust Badges */}
        <div className="uploader-trust-row">
          <div className="uploader-trust-item">
            <div className="uti-icon uti-green">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div>
              <p className="uti-title">Instant Generation</p>
              <p className="uti-desc">Code generated in seconds</p>
            </div>
          </div>
          <div className="uploader-trust-item">
            <div className="uti-icon uti-blue">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <p className="uti-title">100% Secure</p>
              <p className="uti-desc">All processing in your browser</p>
            </div>
          </div>
          <div className="uploader-trust-item">
            <div className="uti-icon uti-purple">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
              </svg>
            </div>
            <div>
              <p className="uti-title">3 AI Models</p>
              <p className="uti-desc">Qwen, Kiro & Gemini</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
