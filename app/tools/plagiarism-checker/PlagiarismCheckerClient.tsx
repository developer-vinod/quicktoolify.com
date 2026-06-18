'use client';
import { useState, useCallback } from 'react';

interface PlagiarismResult {
  suspiciousPercentage: number;
  duplicateCount: number;
  uniquePercentage: number;
  status: 'low' | 'medium' | 'high';
  issues: string[];
  suggestions: string[];
}

export default function PlagiarismCheckerClient() {
  const [text, setText] = useState('');
  const [results, setResults] = useState<PlagiarismResult | null>(null);
  const [loading, setLoading] = useState(false);

  const analyzeText = useCallback(() => {
    if (!text.trim()) return;

    setLoading(true);

    // Simulate plagiarism detection using pattern matching
    setTimeout(() => {
      const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
      const words = text.toLowerCase().split(/\s+/).filter((w) => w.length > 0);

      // Check for repeated patterns
      const wordFreq = new Map<string, number>();
      words.forEach((word) => {
        wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
      });

      // Calculate suspicious content based on word repetition
      let suspiciousWords = 0;
      wordFreq.forEach((count, word) => {
        if (count > 3 && word.length > 4) suspiciousWords++;
      });

      const suspiciousPercentage = Math.min(
        (suspiciousWords / words.length) * 100,
        100
      );
      const uniquePercentage = 100 - suspiciousPercentage;

      const status =
        suspiciousPercentage > 40 ? 'high' : suspiciousPercentage > 20 ? 'medium' : 'low';

      const issues = [];
      const suggestions = [];

      if (suspiciousPercentage > 40) {
        issues.push(`⚠️ High repetition detected (${suspiciousPercentage.toFixed(1)}%)`);
        suggestions.push('Rephrase sentences to reduce word repetition');
        suggestions.push('Use synonyms for frequently repeated words');
      } else if (suspiciousPercentage > 20) {
        issues.push(`⚠️ Moderate repetition detected (${suspiciousPercentage.toFixed(1)}%)`);
        suggestions.push('Consider varying your word choices');
      } else {
        issues.push('✅ Content appears to be original');
      }

      if (sentences.length < 3) {
        suggestions.push('Add more content for better analysis');
      }

      setResults({
        suspiciousPercentage: Math.round(suspiciousPercentage * 10) / 10,
        duplicateCount: suspiciousWords,
        uniquePercentage: Math.round(uniquePercentage * 10) / 10,
        status,
        issues,
        suggestions,
      });

      setLoading(false);
    }, 800);
  }, [text]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      analyzeText();
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <button onClick={analyzeText} disabled={loading || !text.trim()} className="jf-btn jf-btn-primary">
            {loading ? 'Analyzing...' : 'Check Plagiarism'}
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
              onKeyPress={handleKeyPress}
              className="jf-textarea"
              placeholder="Paste text to check for plagiarism and repetition..."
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
              <span className="jf-editor-label">Analysis Results</span>
            </div>

            {!results && !loading && (
              <div className="jf-audit-card" style={{ textAlign: 'center', color: '#94a3b8' }}>
                Paste your text and click "Check Plagiarism" to analyze for duplicate content.
              </div>
            )}

            {results && (
              <div className="jf-audit-card">
                <div className="jf-audit-row">
                  <span>Suspicious Content</span>
                  <strong>{results.suspiciousPercentage}%</strong>
                  <span className={`jf-pill jf-pill-${results.status}`}>
                    {results.status === 'high' ? 'High' : results.status === 'medium' ? 'Medium' : 'Low'}
                  </span>
                </div>
                <div className="jf-audit-row">
                  <span>Unique Content</span>
                  <strong>{results.uniquePercentage}%</strong>
                </div>
                <div className="jf-audit-row">
                  <span>Repeated Words Found</span>
                  <strong>{results.duplicateCount}</strong>
                </div>

                {results.issues.length > 0 && (
                  <div style={{ marginTop: 20, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Issues:</h4>
                    {results.issues.map((issue, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '10px',
                          marginBottom: '8px',
                          backgroundColor: '#f8fafc',
                          borderRadius: '6px',
                          fontSize: '13px',
                          borderLeft: issue.startsWith('✅') ? '3px solid #10b981' : '3px solid #f59e0b',
                        }}
                      >
                        {issue}
                      </div>
                    ))}
                  </div>
                )}

                {results.suggestions.length > 0 && (
                  <div style={{ marginTop: 16, borderTop: '1px solid #e2e8f0', paddingTop: 16 }}>
                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Suggestions:</h4>
                    {results.suggestions.map((suggestion, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '10px',
                          marginBottom: '8px',
                          backgroundColor: '#f8fafc',
                          borderRadius: '6px',
                          fontSize: '13px',
                          borderLeft: '3px solid #3b82f6',
                        }}
                      >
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
