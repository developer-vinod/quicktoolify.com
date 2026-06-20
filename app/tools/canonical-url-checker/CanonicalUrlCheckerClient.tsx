'use client';
import { useMemo, useState } from 'react';

export default function CanonicalUrlCheckerClient() {
  const [url, setUrl] = useState('https://quicktoolify.com/sample-page');
  const [html, setHtml] = useState('');
  const [copied, setCopied] = useState(false);

  const canonicalTag = useMemo(() => {
    const source = html || '';
    const match = source.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
    if (!match) return null;
    const hrefMatch = match[0].match(/href=["']([^"']+)["']/i);
    return hrefMatch ? hrefMatch[1] : null;
  }, [html]);

  const validation = useMemo(() => {
    if (!url.trim()) return 'Enter a page URL.';
    if (!html.trim()) return 'Paste the HTML source or canonical tag.';
    if (!canonicalTag) return 'No canonical tag detected.';
    if (canonicalTag.trim() === url.trim()) return 'Canonical tag matches the page URL.';
    return `Canonical tag points to ${canonicalTag}`;
  }, [url, html, canonicalTag]);

  const handleCopy = () => {
    if (!canonicalTag) return;
    navigator.clipboard.writeText(canonicalTag);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSample = () => {
    setHtml('<link rel="canonical" href="https://quicktoolify.com/sample-page" />');
  };

  const handleClear = () => {
    setUrl('https://quicktoolify.com/sample-page');
    setHtml('');
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>Load Sample</button>
            <button className="jf-btn jf-btn-primary" onClick={handleCopy} disabled={!canonicalTag}>{copied ? 'Copied' : 'Copy Canonical'}</button>
          </div>
          <div className="jf-toolbar-right">
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>Clear</button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Page URL</span>
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="jf-input"
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">HTML Source / Canonical Tag</span>
            </div>
            <textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              className="jf-textarea"
              placeholder='Paste the HTML source or a canonical tag here.'
              rows={10}
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Canonical Validation</span>
            </div>
            <div className="jf-audit-card">
              <div className="jf-audit-row">
                <span>Status</span>
                <strong>{validation}</strong>
              </div>
              <div className="jf-audit-row">
                <span>Detected canonical</span>
                <strong>{canonicalTag || 'None'}</strong>
              </div>
            </div>
            <div className="jf-preview-card">
              <p className="jf-preview-title">Recommended Canonical Tag</p>
              <pre className="jf-output" style={{ whiteSpace: 'pre-wrap', minHeight: 140 }}>
                {`<link rel="canonical" href="${url.trim() || 'https://yourwebsite.com/page'}" />`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
