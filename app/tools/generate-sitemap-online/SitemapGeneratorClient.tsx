'use client';
import { useMemo, useState } from 'react';

const defaultValue = 'https://quicktoolify.com/';

export default function SitemapGeneratorClient() {
  const [urls, setUrls] = useState(defaultValue);
  const [copied, setCopied] = useState(false);

  const sitemapXml = useMemo(() => {
    if (!urls.trim()) return '';
    const lines = urls
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    const urlsXml = lines
      .map((line) => `    <url>\n      <loc>${line}</loc>\n    </url>`)
      .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>`;
  }, [urls]);

  const handleCopy = async () => {
    if (!sitemapXml) return;
    await navigator.clipboard.writeText(sitemapXml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setUrls('');
  };

  const handleSample = () => {
    setUrls(`${defaultValue}\nhttps://quicktoolify.com/blog\nhttps://quicktoolify.com/contact`);
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>Load Sample URLs</button>
            <button className="jf-btn jf-btn-primary" onClick={handleCopy} disabled={!sitemapXml}>{copied ? 'Copied' : 'Copy Sitemap'}</button>
          </div>
          <div className="jf-toolbar-right">
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>Clear</button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Page URLs</span>
            </div>
            <textarea
              value={urls}
              onChange={(e) => setUrls(e.target.value)}
              className="jf-textarea"
              placeholder="Enter one URL per line"
              rows={12}
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Generated XML Sitemap</span>
            </div>
            <pre className="jf-output" style={{ whiteSpace: 'pre-wrap', minHeight: 320 }}>{sitemapXml || 'Enter URLs to generate sitemap XML.'}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}
