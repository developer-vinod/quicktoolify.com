'use client';
import { useState } from 'react';

interface SentimentResult {
  sentiment: 'positive' | 'negative' | 'neutral' | 'mixed';
  score: number;
  confidence: number;
  emotionalTones: { emotion: string; score: number }[];
  keyPhrases: string[];
  suggestions: string[];
}

export default function TextSentimentAnalyzerClient() {
  const [text, setText] = useState('');
  const [results, setResults] = useState<SentimentResult | null>(null);
  const [loading, setLoading] = useState(false);

  const analyzeSentiment = async () => {
    if (!text.trim()) return;

    setLoading(true);

    try {
      const response = await fetch('/api/sentiment-analyzer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim() }),
      });

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
    } finally {
      setLoading(false);
    }
  };

  const sentimentColors: Record<string, string> = {
    positive: '#10b981',
    negative: '#ef4444',
    neutral: '#94a3b8',
    mixed: '#f59e0b',
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <button onClick={analyzeSentiment} disabled={loading || !text.trim()} className="jf-btn jf-btn-primary">
            {loading ? 'Analyzing...' : 'Analyze Sentiment'}
          </button>
          <button
            onClick={() => {
              setText('');
              setResults(null);
            }}
            className="jf-btn jf-btn-ghost"
          >
            Clear
          </button>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Paste Your Text</span>
              <span className="jf-editor-meta">{text.length} chars</span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="jf-textarea"
              placeholder="Paste text to analyze emotional tone and sentiment..."
              style={{ minHeight: '300px' }}
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Sentiment Analysis</span>
            </div>

            {!results && !loading && (
              <div className="jf-audit-card" style={{ textAlign: 'center', color: '#94a3b8' }}>
                Paste your text and click "Analyze Sentiment" to detect emotional tone.
              </div>
            )}

            {results && (
              <div className="jf-audit-card">
                <div className="jf-audit-row">
                  <span>Overall Sentiment</span>
                  <strong style={{ textTransform: 'capitalize', color: sentimentColors[results.sentiment] }}>
                    {results.sentiment}
                  </strong>
                  <span className="jf-pill" style={{ backgroundColor: sentimentColors[results.sentiment] + '20', color: sentimentColors[results.sentiment] }}>
                    {(results.score * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="jf-audit-row">
                  <span>Confidence</span>
                  <strong>{(results.confidence * 100).toFixed(0)}%</strong>
                </div>

                {results.emotionalTones.length > 0 && (
                  <div style={{ marginTop: 20, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Emotional Tones:</h4>
                    {results.emotionalTones.map((tone, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '8px',
                          marginBottom: '8px',
                          backgroundColor: '#f8fafc',
                          borderRadius: '6px',
                          fontSize: '12px',
                          display: 'flex',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span style={{ textTransform: 'capitalize' }}>{tone.emotion}</span>
                        <span style={{ fontWeight: 600, color: '#3b82f6' }}>{Math.round(tone.score * 100)}%</span>
                      </div>
                    ))}
                  </div>
                )}

                {results.keyPhrases.length > 0 && (
                  <div style={{ marginTop: 16, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Key Phrases:</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {results.keyPhrases.map((phrase, idx) => (
                        <span key={idx} style={{ padding: '6px 12px', backgroundColor: '#e0e7ff', borderRadius: '4px', fontSize: '12px', color: '#4f46e5' }}>
                          {phrase}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {results.suggestions.length > 0 && (
                  <div style={{ marginTop: 16, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Suggestions:</h4>
                    {results.suggestions.map((suggestion, idx) => (
                      <div key={idx} style={{ padding: '8px', fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>
                        • {suggestion}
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
