'use client';
import { useMemo, useState } from 'react';

export default function KeywordDensityClient() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const normalized = text.trim();
    if (!normalized) return { words: 0, density: [], unique: 0 };

    const words = normalized.toLowerCase().match(/\b[\w']+\b/g) ?? [];
    const total = words.length;
    const freq: Record<string, number> = {};

    words.forEach((word) => {
      if (word.length < 3) return;
      freq[word] = (freq[word] || 0) + 1;
    });

    const density = Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([word, count]) => ({ word, count, percent: Math.round((count / total) * 1000) / 10 }));

    return { words: total, density, unique: Object.keys(freq).length };
  }, [text]);

  const handleCopy = () => {
    if (!text.trim()) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => setText('');
  const handleSample = () => setText('Optimize your SEO content with natural keyword placement. Focus on relevance and readability. Avoid keyword stuffing while keeping your primary terms visible. This text will show how density is calculated and how keyword optimization improves content performance.');

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>Load Sample</button>
            <button className="jf-btn jf-btn-primary" onClick={handleCopy} disabled={!text.trim()}>{copied ? 'Copied' : 'Copy Text'}</button>
          </div>
          <div className="jf-toolbar-right">
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>Clear</button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Content for Analysis</span>
              <span className="jf-editor-meta">{stats.words} words</span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="jf-textarea"
              placeholder="Paste your content here to analyze keyword density"
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Keyword Density</span>
            </div>
            <div className="jf-audit-card">
              <div className="jf-audit-row">
                <span>Total Words</span>
                <strong>{stats.words}</strong>
              </div>
              <div className="jf-audit-row">
                <span>Unique Keywords</span>
                <strong>{stats.unique}</strong>
              </div>
            </div>

            <div className="keyword-density-table">
              <div className="keyword-density-header">
                <span>Keyword</span><span>Count</span><span>Density</span>
              </div>
              {stats.density.length ? (
                stats.density.map((item) => (
                  <div key={item.word} className="keyword-density-row">
                    <span>{item.word}</span>
                    <span>{item.count}</span>
                    <span>{item.percent}%</span>
                  </div>
                ))
              ) : (
                <p className="jf-output-placeholder">Add text to see keyword density analysis.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
