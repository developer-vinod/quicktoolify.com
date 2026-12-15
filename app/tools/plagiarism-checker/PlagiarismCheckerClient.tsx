'use client';
import { useState } from 'react';

interface Issue { text: string; reason: string; severity: 'info' | 'warning' | 'error' }
interface PlagiarismResult {
  originalityScore: number; suspiciousScore: number;
  status: 'low' | 'medium' | 'high'; wordCount: number; sentenceCount: number;
  issues: Issue[]; suggestions: string[];
  detectedPhrases: Array<{ phrase: string; type: string }>;
  readabilityScore: number; avgSentenceLength: number;
}

const severityColor = { info: '#3b82f6', warning: '#f59e0b', error: '#ef4444' };
const severityBg    = { info: '#eff6ff', warning: '#fffbeb', error: '#fef2f2' };

function ScoreArc({ score, label, color }: { score: number; label: string; color: string }) {
  const r = 36, circ = Math.PI * r;
  const dash = circ - (score / 100) * circ;
  return (
    <div style={{ textAlign: 'center' }}>
      <svg width="90" height="54" viewBox="0 0 90 54">
        <path d="M9 45 A36 36 0 0 1 81 45" fill="none" stroke="#e5e7eb" strokeWidth="8" strokeLinecap="round"/>
        <path d="M9 45 A36 36 0 0 1 81 45" fill="none" stroke={color} strokeWidth="8"
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash}
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}/>
        <text x="45" y="42" textAnchor="middle" fontSize="16" fontWeight="800" fill={color}>{score}</text>
      </svg>
      <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>{label}</div>
    </div>
  );
}

export default function PlagiarismCheckerClient() {
  const [text, setText]       = useState('');
  const [result, setResult]   = useState<PlagiarismResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  async function check() {
    if (!text.trim() || text.length < 50) { setError('Please enter at least 50 characters'); return; }
    setLoading(true); setError(''); setResult(null);
    try {
      const r = await fetch('/api/plagiarism-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setResult(d);
    } catch (err: any) {
      setError(err.message || 'Check failed');
    } finally {
      setLoading(false);
    }
  }

  const statusConfig = {
    low:    { label: 'Low Risk',    color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
    medium: { label: 'Medium Risk', color: '#d97706', bg: '#fffbeb', border: '#fcd34d' },
    high:   { label: 'High Risk',   color: '#dc2626', bg: '#fef2f2', border: '#fecaca' },
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <button onClick={check} disabled={loading || text.length < 50} className="jf-btn jf-btn-primary">
            {loading ? '🔍 Analyzing...' : '🔍 Check Plagiarism'}
          </button>
          <button onClick={() => { setText(''); setResult(null); setError(''); }} className="jf-btn jf-btn-ghost">
            Clear
          </button>
        </div>

        {error && <div style={{ padding: '10px 14px', background: '#fee2e2', borderRadius: 8, color: '#dc2626', marginBottom: 12, fontSize: 14 }}>⚠️ {error}</div>}

        <div className="jf-editors">
          {/* Input */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span>Paste Your Text</span>
              <span className="jf-editor-meta">{text.length} chars · {text.split(/\s+/).filter(Boolean).length} words</span>
            </div>
            <textarea
              value={text} onChange={e => { setText(e.target.value); setResult(null); }}
              className="jf-textarea" style={{ minHeight: 280 }}
              placeholder="Paste text to check for plagiarism, common phrases, grammar issues, and originality score...&#10;&#10;Minimum 50 characters required."
            />
            <div style={{ padding: '8px 12px', background: '#f8fafc', borderTop: '1px solid #e5e7eb', fontSize: 11, color: '#94a3b8' }}>
              ✅ Grammar check via LanguageTool · Common phrase detection · Sentence similarity analysis
            </div>
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>

          {/* Results */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span>Analysis Results</span>
              {result && <span className="jf-editor-meta" style={{ color: statusConfig[result.status].color }}>
                {statusConfig[result.status].label}
              </span>}
            </div>

            {!result && !loading && (
              <div style={{ padding: 32, textAlign: 'center', color: '#94a3b8', fontSize: 14 }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
                <p>Paste text and click "Check Plagiarism"</p>
                <p style={{ fontSize: 12 }}>Checks grammar, common phrases, originality</p>
              </div>
            )}

            {loading && (
              <div style={{ padding: 32, textAlign: 'center', color: '#6366f1' }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>⚡</div>
                <p>Analyzing your text...</p>
                <p style={{ fontSize: 12 }}>Checking grammar & originality</p>
              </div>
            )}

            {result && (
              <div style={{ padding: 16, overflowY: 'auto', maxHeight: 480 }}>
                {/* Score meters */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 16, padding: '16px', background: '#f8fafc', borderRadius: 10 }}>
                  <ScoreArc score={result.originalityScore} label="Originality" color="#16a34a"/>
                  <ScoreArc score={result.readabilityScore} label="Readability" color="#6366f1"/>
                  <ScoreArc score={Math.max(0,100-result.suspiciousScore)} label="Uniqueness" color="#f59e0b"/>
                </div>

                {/* Status badge */}
                <div style={{ padding: '10px 16px', background: statusConfig[result.status].bg, border: `1px solid ${statusConfig[result.status].border}`, borderRadius: 8, marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: statusConfig[result.status].color, fontSize: 14 }}>
                    {statusConfig[result.status].label}
                  </span>
                  <div style={{ fontSize: 11, color: '#64748b' }}>
                    {result.wordCount} words · {result.sentenceCount} sentences · avg {result.avgSentenceLength} words/sentence
                  </div>
                </div>

                {/* Issues */}
                {result.issues.length > 0 && (
                  <div style={{ marginBottom: 12 }}>
                    <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Issues Found</h4>
                    {result.issues.map((issue, i) => (
                      <div key={i} style={{ padding: '8px 12px', background: severityBg[issue.severity], borderLeft: `3px solid ${severityColor[issue.severity]}`, borderRadius: '0 6px 6px 0', marginBottom: 6, fontSize: 12 }}>
                        <span style={{ fontWeight: 600, color: severityColor[issue.severity], fontSize: 10, textTransform: 'uppercase' }}>{issue.reason}</span>
                        <div style={{ marginTop: 2, color: '#374151' }}>{issue.text}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Detected phrases */}
                {result.detectedPhrases.length > 0 && (
                  <div style={{ marginBottom: 12 }}>
                    <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Common Phrases Detected</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {result.detectedPhrases.map((p, i) => (
                        <span key={i} style={{ padding: '3px 10px', background: '#fef3c7', borderRadius: 20, fontSize: 11, color: '#92400e', border: '1px solid #fcd34d' }}>
                          "{p.phrase}"
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Suggestions */}
                {result.suggestions.length > 0 && (
                  <div>
                    <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Suggestions</h4>
                    {result.suggestions.map((s, i) => (
                      <div key={i} style={{ padding: '8px 12px', background: '#eff6ff', borderLeft: '3px solid #3b82f6', borderRadius: '0 6px 6px 0', marginBottom: 6, fontSize: 12, color: '#1e40af' }}>
                        💡 {s}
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
