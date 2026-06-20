'use client';
import { useMemo, useState } from 'react';

const SCHEMA_TYPES = [
  { value: 'article', label: 'Article' },
  { value: 'faq', label: 'FAQ' },
  { value: 'product', label: 'Product' },
  { value: 'event', label: 'Event' },
  { value: 'organization', label: 'Organization' },
];

export default function SchemaGeneratorClient() {
  const [type, setType] = useState('article');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('https://quicktoolify.com/sample-page');
  const [date, setDate] = useState('2026-01-01');
  const [price, setPrice] = useState('0');
  const [currency, setCurrency] = useState('USD');
  const [copied, setCopied] = useState(false);

  const schema = useMemo(() => {
    if (!title.trim() || !description.trim()) return null;

    const base = {
      '@context': 'https://schema.org',
      '@type': type.charAt(0).toUpperCase() + type.slice(1),
      name: title,
      description,
      url,
    } as any;

    if (type === 'article') {
      return {
        ...base,
        headline: title,
        datePublished: date,
      };
    }

    if (type === 'faq') {
      return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: title,
            acceptedAnswer: {
              '@type': 'Answer',
              text: description,
            },
          },
        ],
      };
    }

    if (type === 'product') {
      return {
        ...base,
        offers: {
          '@type': 'Offer',
          price,
          priceCurrency: currency,
        },
      };
    }

    if (type === 'event') {
      return {
        ...base,
        startDate: date,
        location: {
          '@type': 'Place',
          name: 'Online',
        },
      };
    }

    if (type === 'organization') {
      return {
        ...base,
        logo: 'https://quicktoolify.com/logo/quicktoolify-logo.png',
      };
    }

    return base;
  }, [type, title, description, url, date, price, currency]);

  const handleCopy = () => {
    if (!schema) return;
    navigator.clipboard.writeText(JSON.stringify(schema, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSample = () => {
    setTitle('QuickToolify SEO Tools');
    setDescription('Generate valid schema markup for your SEO pages with JSON-LD structured data.');
    setUrl('https://quicktoolify.com');
  };

  const handleClear = () => {
    setTitle('');
    setDescription('');
    setUrl('https://quicktoolify.com/sample-page');
    setDate('2026-01-01');
    setPrice('0');
    setCurrency('USD');
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>Load Sample</button>
            <button className="jf-btn jf-btn-primary" onClick={handleCopy} disabled={!schema}>{copied ? 'Copied' : 'Copy Schema'}</button>
          </div>
          <div className="jf-toolbar-right">
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>Clear</button>
          </div>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Schema Type</span>
            </div>
            <select className="jf-input" value={type} onChange={(e) => setType(e.target.value)}>
              {SCHEMA_TYPES.map((schemaType) => (
                <option key={schemaType.value} value={schemaType.value}>{schemaType.label}</option>
              ))}
            </select>

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Title / Question</span>
            </div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="jf-input"
              placeholder="Enter the title or question"
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Description / Answer</span>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="jf-textarea"
              placeholder="Enter the description or answer"
            />

            <div className="jf-editor-header" style={{ marginTop: 20 }}>
              <span className="jf-editor-label">Page URL</span>
            </div>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="jf-input"
              placeholder="https://example.com/page"
            />

            {(type === 'event' || type === 'article') && (
              <>
                <div className="jf-editor-header" style={{ marginTop: 20 }}>
                  <span className="jf-editor-label">Date</span>
                </div>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="jf-input" />
              </>
            )}

            {type === 'product' && (
              <>
                <div className="jf-editor-header" style={{ marginTop: 20 }}>
                  <span className="jf-editor-label">Price</span>
                </div>
                <div style={{ display: 'grid', gap: 12 }}>
                  <input value={price} onChange={(e) => setPrice(e.target.value)} className="jf-input" placeholder="0" />
                  <input value={currency} onChange={(e) => setCurrency(e.target.value)} className="jf-input" placeholder="USD" />
                </div>
              </>
            )}
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Generated JSON-LD</span>
            </div>
            {schema ? (
              <pre className="jf-output" style={{ whiteSpace: 'pre-wrap', minHeight: 320 }}>{JSON.stringify(schema, null, 2)}</pre>
            ) : (
              <div className="jf-output-placeholder" style={{ minHeight: 320 }}>Fill out the form to generate structured data markup.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
