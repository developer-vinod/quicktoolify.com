'use client';
import { useState } from 'react';

interface H1Result {
  text: string;
  length: number;
}

export default function H1TagAnalyzerClient() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    h1Count: number;
    h1Tags: H1Result[];
    hasH1: boolean;
    issues: string[];
  } | null>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('/api/h1-analyzer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to analyze URL');
        return;
      }

      setResults(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while analyzing the URL');
    } finally {
      setLoading(false);
    }
  };

  const handleSampleUrl = () => {
    setUrl('https://www.example.com');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAnalyze();
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button onClick={handleSampleUrl} className="jf-btn jf-btn-ghost">
              Load Sample
            </button>
          </div>
          <div className="jf-toolbar-right">
            <button
              className="jf-btn jf-btn-ghost jf-btn-clear"
              onClick={() => {
                setUrl('');
                setResults(null);
                setError('');
              }}
            >
              Clear
            </button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Website URL</span>
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyPress={handleKeyPress}
              className="jf-input"
              placeholder="https://example.com"
            />

            <button
              onClick={handleAnalyze}
              disabled={loading || !url.trim()}
              className="jf-btn jf-btn-primary"
              style={{ marginTop: 20, width: '100%' }}
            >
              {loading ? 'Analyzing...' : 'Analyze H1 Tags'}
            </button>

            {error && (
              <div
                className="jf-editor-header"
                style={{ marginTop: 20, color: '#ef4444', fontWeight: 600 }}
              >
                {error}
              </div>
            )}
          </div>

          <div className="jf-divider">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Analysis Results</span>
            </div>

            {!results && !error && (
              <div className="jf-audit-card" style={{ textAlign: 'center', color: '#94a3b8' }}>
                Enter a URL and click "Analyze H1 Tags" to get started.
              </div>
            )}

            {results && (
              <div className="jf-audit-card">
                <div className="jf-audit-row">
                  <span>Total H1 Tags Found</span>
                  <strong>{results.h1Count}</strong>
                  <span
                    className={`jf-pill ${
                      results.h1Count === 1 ? 'jf-pill-good' : 'jf-pill-warning'
                    }`}
                  >
                    {results.h1Count === 1 ? 'Perfect' : 'Check'}
                  </span>
                </div>

                {results.h1Tags.length > 0 && (
                  <>
                    <div style={{ marginTop: 20, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                      <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>
                        H1 Tags Found:
                      </h4>
                      {results.h1Tags.map((h1, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '12px',
                            marginBottom: '8px',
                            backgroundColor: '#f8fafc',
                            borderRadius: '6px',
                            borderLeft: '3px solid #3b82f6',
                          }}
                        >
                          <p style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: 500 }}>
                            #{idx + 1} ({h1.length} chars)
                          </p>
                          <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>
                            {h1.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {results.issues.length > 0 && (
                  <div style={{ marginTop: 20, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>
                      Issues & Recommendations:
                    </h4>
                    {results.issues.map((issue, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '10px',
                          marginBottom: '8px',
                          backgroundColor: '#f8fafc',
                          borderRadius: '6px',
                          fontSize: '13px',
                          borderLeft:
                            issue.startsWith('✅') || issue.includes('looks good')
                              ? '3px solid #10b981'
                              : '3px solid #f59e0b',
                        }}
                      >
                        {issue}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
