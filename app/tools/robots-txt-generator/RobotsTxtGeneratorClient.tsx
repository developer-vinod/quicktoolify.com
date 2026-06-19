'use client';
import { useMemo, useState } from 'react';

const DEFAULT_TEMPLATE = `User-agent: *
Disallow:
Allow: /
Sitemap: https://yourwebsite.com/sitemap.xml`;

export default function RobotsTxtGeneratorClient() {
  const [userAgent, setUserAgent] = useState('*');
  const [disallow, setDisallow] = useState('/admin\n/private');
  const [allow, setAllow] = useState('/');
  const [sitemap, setSitemap] = useState('https://yourwebsite.com/sitemap.xml');
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const lines = [`User-agent: ${userAgent.trim() || '*'}`];
    if (disallow.trim()) {
      disallow.split(/\n+/).forEach((path) => {
        const cleaned = path.trim();
        if (cleaned) lines.push(`Disallow: ${cleaned}`);
      });
    }
    if (allow.trim()) {
      allow.split(/\n+/).forEach((path) => {
        const cleaned = path.trim();
        if (cleaned) lines.push(`Allow: ${cleaned}`);
      });
    }
    if (sitemap.trim()) {
      lines.push(`Sitemap: ${sitemap.trim()}`);
    }
    return lines.join('\n');
  }, [userAgent, disallow, allow, sitemap]);

  const handleCopy = () => {
    if (!output.trim()) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setUserAgent('*');
    setDisallow('/admin\n/private');
    setAllow('/');
    setSitemap('https://yourwebsite.com/sitemap.xml');
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button className="jf-btn jf-btn-ghost" onClick={handleReset}>Reset</button>
            <button className="jf-btn jf-btn-primary" onClick={handleCopy}>{copied ? 'Copied' : 'Copy robots.txt'}</button>
          </div>
          <div className="jf-toolbar-right">
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={() => setDisallow('')}>Clear Disallow</button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">User Agent</span>
            </div>
            <input
              type="text"
              value={userAgent}
              onChange={(e) => setUserAgent(e.target.value)}
              className="jf-input"
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Disallow Paths</span>
              <span className="jf-editor-meta">One per line</span>
            </div>
            <textarea
              value={disallow}
              onChange={(e) => setDisallow(e.target.value)}
              className="jf-textarea"
              rows={5}
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Allow Paths</span>
              <span className="jf-editor-meta">One per line</span>
            </div>
            <textarea
              value={allow}
              onChange={(e) => setAllow(e.target.value)}
              className="jf-textarea"
              rows={3}
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Sitemap URL</span>
            </div>
            <input
              type="text"
              value={sitemap}
              onChange={(e) => setSitemap(e.target.value)}
              className="jf-input"
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">robots.txt Preview</span>
            </div>
            <pre className="jf-output" style={{ whiteSpace: 'pre-wrap', minHeight: 280 }}>{output || DEFAULT_TEMPLATE}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}
