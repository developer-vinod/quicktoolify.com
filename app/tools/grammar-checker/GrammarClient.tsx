'use client';
import { useState } from 'react';

interface GrammarIssue {
  original: string; corrected: string; reason: string;
  offset: number; length: number; category: string;
}

interface GrammarResult {
  correctedText: string;
  issues: GrammarIssue[];
  source: string;
  improvementCount: number;
}

// Simple diff — highlight changed words
function DiffView({ original, corrected }: { original: string; corrected: string }) {
  const origWords = original.split(/(\s+)/);
  const corrWords = corrected.split(/(\s+)/);
  const maxLen = Math.max(origWords.length, corrWords.length);
  const parts: JSX.Element[] = [];
  for (let i = 0; i < maxLen; i++) {
    const o = origWords[i] ?? '';
    const c = corrWords[i] ?? '';
    if (o === c) {
      parts.push(<span key={i}>{c}</span>);
    } else if (c && !o) {
      parts.push(<span key={i} style={{ background: '#bbf7d0', borderRadius: 3, padding: '0 2px' }}>{c}</span>);
    } else if (o && !c) {
      parts.push(<span key={i} style={{ background: '#fecaca', borderRadius: 3, padding: '0 2px', textDecoration: 'line-through' }}>{o}</span>);
    } else {
      parts.push(
        <span key={i}>
          <span style={{ background: '#fecaca', borderRadius: 3, padding: '0 2px', textDecoration: 'line-through', marginRight: 2 }}>{o}</span>
          <span style={{ background: '#bbf7d0', borderRadius: 3, padding: '0 2px' }}>{c}</span>
        </span>
      );
    }
  }
  return <div style={{ lineHeight: 1.8, fontSize: 14, whiteSpace: 'pre-wrap' }}>{parts}</div>;
}

export default function GrammarClient() {
  const [text, setText]       = useState('');
  const [result, setResult]   = useState<GrammarResult | null>(null);
  const [mode, setMode]       = useState<'corrected' | 'diff'>('diff');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [copied, setCopied]   = useState(false);

  async function check() {
    if (!text.trim() || text.length < 10) { setError('Enter at least 10 characters'); return; }
    setLoading(true); setError(''); setResult(null);

    try {
      // 1. Try LanguageTool first (free, no key, real grammar check)
      let ltIssues: GrammarIssue[] = [];
      try {
        const lt = await fetch('https://api.languagetool.org/v2/check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ text: text.slice(0, 2000), language: 'en-US', enabledOnly: 'false' }),
          signal: AbortSignal.timeout(8000),
        });
        if (lt.ok) {
          const ltData = await lt.json();
          ltIssues = (ltData.matches || []).map((m: any) => ({
            original:  m.context.text.slice(m.context.offset, m.context.offset + m.context.length),
            corrected: m.replacements?.[0]?.value || '',
            reason:    m.message,
            offset:    m.offset,
            length:    m.length,
            category:  m.rule?.category?.name || 'Grammar',
          })).filter((i: GrammarIssue) => i.corrected);
        }
      } catch {}

      // 2. Build corrected text from LanguageTool suggestions
      let correctedText = text;
      if (ltIssues.length > 0) {
        // Apply fixes from end to start to preserve offsets
        const sortedIssues = [...ltIssues].sort((a, b) => b.offset - a.offset);
        let t = text;
        for (const issue of sortedIssues) {
          if (issue.corrected) {
            t = t.slice(0, issue.offset) + issue.corrected + t.slice(issue.offset + issue.length);
          }
        }
        correctedText = t;
      }

      // 3. If LanguageTool found nothing or we want AI polish, use Groq
      if (ltIssues.length === 0) {
        const res = await fetch('/api/groq-generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: `Correct the following text for grammar, spelling, and punctuation. Return ONLY the corrected text, no explanations:\n\n${text.trim()}`,
            maxTokens: 1500,
          }),
        });
        const d = await res.json();
        if (d.text) correctedText = d.text;
      }

      // Count actual changes
      const origWords = text.split(/\s+/);
      const corrWords = correctedText.split(/\s+/);
      let changes = 0;
      const maxLen = Math.max(origWords.length, corrWords.length);
      for (let i = 0; i < maxLen; i++) {
        if (origWords[i] !== corrWords[i]) changes++;
      }

      setResult({
        correctedText,
        issues: ltIssues.slice(0, 15),
        source: ltIssues.length > 0 ? 'LanguageTool + AI' : 'AI Grammar Check',
        improvementCount: Math.max(changes, ltIssues.length),
      });

    } catch (err: any) {
      setError(`Error: ${err.message || 'Check failed'}`);
    } finally {
      setLoading(false);
    }
  }

  function copyResult() {
    if (result?.correctedText) {
      navigator.clipboard.writeText(result.correctedText);
      setCopied(true); setTimeout(() => setCopied(false), 2000);
    }
  }

  const categoryColors: Record<string, string> = {
    'Typos': '#ef4444', 'Grammar': '#f59e0b', 'Punctuation': '#8b5cf6',
    'Style': '#3b82f6', 'Spelling': '#ef4444', 'default': '#6b7280',
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="jf-btn jf-btn-primary" onClick={check} disabled={loading || !text.trim()}>
              {loading ? '⏳ Checking...' : '✍️ Check Grammar'}
            </button>
            {result && (
              <>
                <button onClick={() => setMode('diff')} className={`jf-btn ${mode === 'diff' ? 'jf-btn-primary' : 'jf-btn-ghost'}`}>
                  🔴🟢 Show Changes
                </button>
                <button onClick={() => setMode('corrected')} className={`jf-btn ${mode === 'corrected' ? 'jf-btn-primary' : 'jf-btn-ghost'}`}>
                  ✅ Corrected Text
                </button>
              </>
            )}
          </div>
        </div>

        {error && <div className="jf-error-banner">{error}</div>}

        <div className="jf-editors">
          {/* Input */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span>Your Text</span>
              {text && <span className="jf-char-count">{text.split(/\s+/).filter(Boolean).length} words</span>}
            </div>
            <textarea
              className="jf-textarea" value={text}
              onChange={e => { setText(e.target.value); setResult(null); }}
              placeholder="Paste your text here to check grammar, spelling, and style..."
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>

          {/* Output */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span>{result ? (mode === 'diff' ? '🔴🟢 Changes Highlighted' : '✅ Corrected') : 'Result'}</span>
              {result && <span className="jf-char-count" style={{ color: '#16a34a' }}>
                {result.improvementCount} improvement{result.improvementCount !== 1 ? 's' : ''}
              </span>}
            </div>

            <div className="jf-output" style={{ minHeight: 200, padding: 12 }}>
              {!result && !loading && (
                <span className="jf-output-placeholder">Corrected text appears here...</span>
              )}
              {loading && (
                <div style={{ textAlign: 'center', padding: 32, color: '#6366f1' }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>⚡</div>
                  <p style={{ fontSize: 13 }}>Checking grammar...</p>
                </div>
              )}
              {result && mode === 'diff' && (
                <DiffView original={text} corrected={result.correctedText}/>
              )}
              {result && mode === 'corrected' && (
                <pre style={{ whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
                  {result.correctedText}
                </pre>
              )}
            </div>

            {result && (
              <div style={{ display: 'flex', gap: 8, padding: '8px 12px', borderTop: '1px solid #e5e7eb' }}>
                <button className={`jf-copy-btn ${copied ? 'jf-copy-success' : ''}`} onClick={copyResult}>
                  {copied ? '✓ Copied!' : '📋 Copy'}
                </button>
                <span style={{ fontSize: 11, color: '#94a3b8', alignSelf: 'center' }}>
                  Source: {result.source}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Issues list from LanguageTool */}
        {result && result.issues.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>
              📋 Detailed Issues ({result.issues.length})
            </h3>
            <div style={{ display: 'grid', gap: 6 }}>
              {result.issues.map((issue, i) => (
                <div key={i} style={{ padding: '8px 12px', background: '#f8fafc', border: '1px solid #e5e7eb', borderLeft: `3px solid ${categoryColors[issue.category] || categoryColors.default}`, borderRadius: '0 8px 8px 0', fontSize: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                    <span style={{ fontWeight: 600, color: categoryColors[issue.category] || categoryColors.default, fontSize: 10, textTransform: 'uppercase' }}>{issue.category}</span>
                    {issue.corrected && (
                      <span style={{ color: '#16a34a', fontSize: 11 }}>→ "{issue.corrected}"</span>
                    )}
                  </div>
                  <div style={{ color: '#374151' }}>{issue.reason}</div>
                  {issue.original && (
                    <div style={{ marginTop: 2, color: '#94a3b8', fontSize: 11 }}>
                      Found: "<span style={{ color: '#dc2626' }}>{issue.original}</span>"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
