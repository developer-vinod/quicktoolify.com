'use client';
import { useMemo, useState } from 'react';

function htmlToMarkdown(html: string) {
  if (!html) return '';

  let markdown = html;
  markdown = markdown.replace(/<\s*strong\s*>/gi, '**').replace(/<\s*\/\s*strong\s*>/gi, '**');
  markdown = markdown.replace(/<\s*b\s*>/gi, '**').replace(/<\s*\/\s*b\s*>/gi, '**');
  markdown = markdown.replace(/<\s*em\s*>/gi, '*').replace(/<\s*\/\s*em\s*>/gi, '*');
  markdown = markdown.replace(/<\s*i\s*>/gi, '*').replace(/<\s*\/\s*i\s*>/gi, '*');
  markdown = markdown.replace(/<\s*h1\s*>/gi, '# ').replace(/<\s*\/\s*h1\s*>/gi, '\n\n');
  markdown = markdown.replace(/<\s*h2\s*>/gi, '## ').replace(/<\s*\/\s*h2\s*>/gi, '\n\n');
  markdown = markdown.replace(/<\s*h3\s*>/gi, '### ').replace(/<\s*\/\s*h3\s*>/gi, '\n\n');
  markdown = markdown.replace(/<\s*h4\s*>/gi, '#### ').replace(/<\s*\/\s*h4\s*>/gi, '\n\n');
  markdown = markdown.replace(/<\s*p\s*>/gi, '').replace(/<\s*\/\s*p\s*>/gi, '\n\n');
  markdown = markdown.replace(/<\s*br\s*\/?>/gi, '\n');
  markdown = markdown.replace(/<\s*ul\s*>/gi, '').replace(/<\s*\/\s*ul\s*>/gi, '\n');
  markdown = markdown.replace(/<\s*ol\s*>/gi, '').replace(/<\s*\/\s*ol\s*>/gi, '\n');
  markdown = markdown.replace(/<\s*li\s*>/gi, '- ').replace(/<\s*\/\s*li\s*>/gi, '\n');
  markdown = markdown.replace(/<\s*a[^>]*href="([^"]*)"[^>]*>(.*?)<\s*\/\s*a\s*>/gi, '[$2]($1)');
  markdown = markdown.replace(/<\s*code\s*>/gi, '`').replace(/<\s*\/\s*code\s*>/gi, '`');
  markdown = markdown.replace(/<\s*pre\s*>/gi, '\n```\n').replace(/<\s*\/\s*pre\s*>/gi, '\n```\n');
  markdown = markdown.replace(/<[^>]+>/g, '');
  markdown = markdown.replace(/\n{3,}/g, '\n\n');
  return markdown.trim();
}

export default function HtmlToMarkdownClient() {
  const [html, setHtml] = useState('<h1>Hello World</h1>\n<p>This is a sample <strong>HTML</strong> snippet with <a href="https://www.quicktoolify.com">links</a>.</p>');
  const [copied, setCopied] = useState(false);

  const markdown = useMemo(() => htmlToMarkdown(html), [html]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setHtml('');
  };

  const handleSample = () => {
    setHtml('<h1>Welcome to QuickToolify</h1>\n<p>Convert HTML to Markdown instantly with this free tool.</p>\n<ul>\n<li>Easy conversion</li>\n<li>Links to Markdown</li>\n<li>Code blocks</li>\n</ul>');
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>Load Sample HTML</button>
            <button className="jf-btn jf-btn-primary" onClick={handleCopy} disabled={!markdown}>{copied ? 'Copied' : 'Copy Markdown'}</button>
          </div>
          <div className="jf-toolbar-right">
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>Clear</button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header"><span className="jf-editor-label">HTML Input</span></div>
            <textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              className="jf-textarea"
              placeholder="Paste HTML code here"
              rows={14}
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header"><span className="jf-editor-label">Markdown Output</span></div>
            <pre className="jf-output" style={{ whiteSpace: 'pre-wrap', minHeight: 320 }}>{markdown || 'Converted Markdown appears here.'}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}
