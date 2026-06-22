'use client';
import { useMemo, useState } from 'react';

export default function SerpPreviewClient() {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('https://www.quicktoolify.com/sample-page');
  const [description, setDescription] = useState('');
  const [copied, setCopied] = useState(false);

  const titleLength = title.trim().length;
  const descriptionLength = description.trim().length;

  const titleWarning = useMemo(() => {
    if (!titleLength) return 'Add a search title.';
    if (titleLength > 60) return 'Title too long';
    if (titleLength < 40) return 'Title may be too short';
    return 'Title looks good';
  }, [titleLength]);

  const descriptionWarning = useMemo(() => {
    if (!descriptionLength) return 'Add a meta description.';
    if (descriptionLength > 160) return 'Description too long';
    if (descriptionLength < 120) return 'Description may be too short';
    return 'Description looks good';
  }, [descriptionLength]);

  const handleCopy = () => {
    const snippet = `${title}\n${url}\n${description}`.trim();
    if (!snippet) return;
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSample = () => {
    setTitle('Free Google SERP Preview Tool for SEO Snippets');
    setUrl('https://www.quicktoolify.com/serp-preview');
    setDescription('See how your title, URL and meta description will look in search results. Optimize your snippet for clicks and visibility.');
  };

  const handleClear = () => {
    setTitle('');
    setUrl('https://www.quicktoolify.com/sample-page');
    setDescription('');
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>Load Sample</button>
            <button className="jf-btn jf-btn-primary" onClick={handleCopy} disabled={!title && !description}> {copied ? 'Copied' : 'Copy Preview'} </button>
          </div>
          <div className="jf-toolbar-right">
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>Clear</button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Search Title</span>
              <span className="jf-editor-meta">{titleLength} / 60 chars</span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="jf-input"
              placeholder="Enter your search result title"
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Page URL</span>
            </div>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="jf-input"
              placeholder="https://example.com/page"
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Meta Description</span>
              <span className="jf-editor-meta">{descriptionLength} / 160 chars</span>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="jf-textarea"
              placeholder="Enter your meta description"
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Google Search Preview</span>
            </div>
            <div className="serp-card">
              <span className="serp-url">{url || 'https://yourwebsite.com/sample-page'}</span>
              <h3 className="serp-title">{title || 'Your title will appear here'}</h3>
              <p className="serp-description">{description || 'Your meta description will appear here in search results.'}</p>
            </div>

            <div className="jf-audit-card">
              <div className="jf-audit-row">
                <span>Title note</span>
                <strong>{titleWarning}</strong>
              </div>
              <div className="jf-audit-row">
                <span>Description note</span>
                <strong>{descriptionWarning}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
