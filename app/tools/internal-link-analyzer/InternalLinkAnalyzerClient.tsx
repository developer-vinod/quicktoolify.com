'use client';
import { useState } from 'react';

interface LinkData {
  url: string;
  text: string;
  type: string;
}

export default function InternalLinkAnalyzerClient() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{
    totalLinks: number;
    internalCount: number;
    externalCount: number;
    brokenCount: number;
    internalLinks: LinkData[];
    externalLinks: LinkData[];
    brokenLinks: LinkData[];
    issues: string[];
  } | null>(null);
  const [error, setError] = useState('');
  const [expandedSection, setExpandedSection] = useState<string | null>('internal');

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('/api/internal-link-analyzer', {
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
              {loading ? 'Analyzing...' : 'Analyze Links'}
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
                Enter a URL and click "Analyze Links" to get started.
              </div>
            )}

            {results && (
              <div className="jf-audit-card">
                <div className="jf-audit-row">
                  <span>Total Links Found</span>
                  <strong>{results.totalLinks}</strong>
                </div>
                <div className="jf-audit-row">
                  <span>Internal Links</span>
                  <strong>{results.internalCount}</strong>
                  <span className="jf-pill jf-pill-good">Good</span>
                </div>
                <div className="jf-audit-row">
                  <span>External Links</span>
                  <strong>{results.externalCount}</strong>
                </div>
                <div className="jf-audit-row">
                  <span>Broken/Anchor Links</span>
                  <strong>{results.brokenCount}</strong>
                  <span
                    className={`jf-pill ${
                      results.brokenCount === 0 ? 'jf-pill-good' : 'jf-pill-warning'
                    }`}
                  >
                    {results.brokenCount === 0 ? 'None' : 'Check'}
                  </span>
                </div>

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
                            issue.startsWith('✅')
                              ? '3px solid #10b981'
                              : '3px solid #f59e0b',
                        }}
                      >
                        {issue}
                      </div>
                    ))}
                  </div>
                )}

                {/* Internal Links Section */}
                {results.internalLinks.length > 0 && (
                  <div style={{ marginTop: 20, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <button
                      onClick={() =>
                        setExpandedSection(
                          expandedSection === 'internal' ? null : 'internal'
                        )
                      }
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        width: '100%',
                        textAlign: 'left',
                        padding: 0,
                        marginBottom: 12,
                      }}
                    >
                      <h4
                        style={{
                          margin: 0,
                          fontSize: '14px',
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <span>{expandedSection === 'internal' ? '▼' : '▶'}</span>
                        Internal Links ({results.internalCount})
                      </h4>
                    </button>
                    {expandedSection === 'internal' && (
                      <div>
                        {results.internalLinks.slice(0, 10).map((link, idx) => (
                          <div
                            key={idx}
                            style={{
                              padding: '10px',
                              marginBottom: '8px',
                              backgroundColor: '#f8fafc',
                              borderRadius: '6px',
                              fontSize: '12px',
                              borderLeft: '3px solid #3b82f6',
                            }}
                          >
                            <p style={{ margin: '0 0 4px 0', fontWeight: 500 }}>
                              {link.text}
                            </p>
                            <p
                              style={{
                                margin: 0,
                                color: '#64748b',
                                wordBreak: 'break-all',
                              }}
                            >
                              {link.url}
                            </p>
                          </div>
                        ))}
                        {results.internalCount > 10 && (
                          <p style={{ margin: 12, color: '#94a3b8', fontSize: '12px' }}>
                            +{results.internalCount - 10} more internal links...
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* External Links Section */}
                {results.externalLinks.length > 0 && (
                  <div style={{ marginTop: 20, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <button
                      onClick={() =>
                        setExpandedSection(
                          expandedSection === 'external' ? null : 'external'
                        )
                      }
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        width: '100%',
                        textAlign: 'left',
                        padding: 0,
                        marginBottom: 12,
                      }}
                    >
                      <h4
                        style={{
                          margin: 0,
                          fontSize: '14px',
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                        }}
                      >
                        <span>{expandedSection === 'external' ? '▼' : '▶'}</span>
                        External Links ({results.externalCount})
                      </h4>
                    </button>
                    {expandedSection === 'external' && (
                      <div>
                        {results.externalLinks.slice(0, 10).map((link, idx) => (
                          <div
                            key={idx}
                            style={{
                              padding: '10px',
                              marginBottom: '8px',
                              backgroundColor: '#f8fafc',
                              borderRadius: '6px',
                              fontSize: '12px',
                              borderLeft: '3px solid #10b981',
                            }}
                          >
                            <p style={{ margin: '0 0 4px 0', fontWeight: 500 }}>
                              {link.text}
                            </p>
                            <p
                              style={{
                                margin: 0,
                                color: '#64748b',
                                wordBreak: 'break-all',
                              }}
                            >
                              {link.url}
                            </p>
                          </div>
                        ))}
                        {results.externalCount > 10 && (
                          <p style={{ margin: 12, color: '#94a3b8', fontSize: '12px' }}>
                            +{results.externalCount - 10} more external links...
                          </p>
                        )}
                      </div>
                    )}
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
