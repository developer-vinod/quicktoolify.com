'use client';
import { useMemo, useState } from 'react';

export default function MetaTagAnalyzerClient() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [keywords, setKeywords] = useState('');
  const [copied, setCopied] = useState(false);

  const titleLength = title.trim().length;
  const descriptionLength = description.trim().length;
  const keywordList = keywords
    .split(/[,;\n]+/)
    .map((keyword) => keyword.trim())
    .filter(Boolean);

  const titleStatus = useMemo(() => {
    if (!titleLength) return 'Missing';
    if (titleLength > 60) return 'Too Long';
    if (titleLength < 40) return 'Short';
    return 'Good';
  }, [titleLength]);

  const descriptionStatus = useMemo(() => {
    if (!descriptionLength) return 'Missing';
    if (descriptionLength > 160) return 'Too Long';
    if (descriptionLength < 120) return 'Short';
    return 'Good';
  }, [descriptionLength]);

  const keywordCount = keywordList.length;

  const keywordQuality = useMemo(() => {
    if (!keywordCount) return 'No keywords';
    if (keywordCount <= 3) return 'Add more keywords';
    if (keywordCount <= 6) return 'Good';
    return 'Too many keywords';
  }, [keywordCount]);

  const suggestions = useMemo(() => {
    const items = [] as string[];
    if (!titleLength) items.push('Add a descriptive title under 60 characters.');
    if (titleStatus === 'Too Long') items.push('Shorten the title to 50-60 characters.');
    if (descriptionStatus === 'Too Long') items.push('Trim the meta description to 150-160 characters.');
    if (descriptionStatus === 'Short') items.push('Expand the description with relevant keywords and benefits.');
    if (keywordQuality === 'Add more keywords') items.push('Add 3-6 relevant keywords separated by commas.');
    if (keywordQuality === 'Too many keywords') items.push('Use fewer, more focused keywords to avoid keyword stuffing.');
    return items;
  }, [titleStatus, descriptionStatus, keywordQuality, titleLength]);

  const handleCopy = () => {
    const content = `Title: ${title.trim()}\nDescription: ${description.trim()}\nKeywords: ${keywordList.join(', ')}`.trim();
    if (!content) return;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSample = () => {
    setTitle('Best SEO Tools for Small Business Websites');
    setDescription('Discover the best free SEO tools to optimize on-page metadata, improve search snippets, and boost organic traffic without any signup.');
    setKeywords('SEO, meta tags, page title, meta description, search preview');
  };

  const handleClear = () => {
    setTitle('');
    setDescription('');
    setKeywords('');
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button onClick={handleSample} className="jf-btn jf-btn-ghost">Load Sample</button>
            <button onClick={handleCopy} className="jf-btn jf-btn-primary" disabled={!title && !description && !keywordCount}>
              {copied ? 'Copied' : 'Copy Tags'}
            </button>
          </div>
          <div className="jf-toolbar-right">
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>Clear</button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Meta Title</span>
              <span className="jf-editor-meta">{titleLength} / 60 chars</span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="jf-input"
              placeholder="Page title here"
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Meta Description</span>
              <span className="jf-editor-meta">{descriptionLength} / 160 chars</span>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="jf-textarea"
              placeholder="Page meta description"
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Keyword Tags</span>
              <span className="jf-editor-meta">{keywordCount} keywords</span>
            </div>
            <textarea
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              className="jf-textarea"
              placeholder="Enter keywords separated by comma"
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Audit Results</span>
            </div>
            <div className="jf-audit-card">
              <div className="jf-audit-row">
                <span>Title Length</span>
                <strong>{titleLength} chars</strong>
                <span className={`jf-pill jf-pill-${titleStatus.replace(' ', '-').toLowerCase()}`}>{titleStatus}</span>
              </div>
              <div className="jf-audit-row">
                <span>Description Length</span>
                <strong>{descriptionLength} chars</strong>
                <span className={`jf-pill jf-pill-${descriptionStatus.replace(' ', '-').toLowerCase()}`}>{descriptionStatus}</span>
              </div>
              <div className="jf-audit-row">
                <span>Keyword Tags</span>
                <strong>{keywordCount}</strong>
                <span className={`jf-pill jf-pill-${keywordQuality.replace(/ /g, '-').toLowerCase()}`}>{keywordQuality}</span>
              </div>
            </div>

            {suggestions.length > 0 && (
              <div className="jf-feedback-card">
                <h4>Suggestions</h4>
                <ul>
                  {suggestions.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="jf-preview-card">
              <p className="jf-preview-title">Search Result Preview</p>
              <div>
                <h3>{title || 'Your page title will appear here'}</h3>
                <p className="jf-preview-url">https://yourwebsite.com/sample-page</p>
                <p>{description || 'Your meta description will appear here and show how it looks in search results.'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
