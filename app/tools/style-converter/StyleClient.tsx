'use client';
import { useState } from 'react';

export default function StyleClient() {
  const [text, setText] = useState('');
  const [style, setStyle] = useState('professional');
  const [response, setResponse] = useState<{ styledText?: string; source: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleConvert = async () => {
    if (!text.trim() || text.length < 20) {
      setError('Text must be at least 20 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/style-convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, targetStyle: style }),
      });

      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(`Error: ${err instanceof Error ? err.message : 'Unknown'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (response?.styledText) {
      navigator.clipboard.writeText(response.styledText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className='uploader-section'>
      <div className='jf-wrapper'>
        <div className='jf-toolbar'>
          <div className='jf-toolbar-left'>
            <button className='jf-btn jf-btn-primary' onClick={handleConvert} disabled={loading || !text.trim()}>
              {loading ? 'Converting...' : 'Convert Style'}
            </button>
          </div>
        </div>

        {error && <div className='jf-error-banner'>{error}</div>}

        <div className='jf-editors'>
          <div className='jf-editor-col'>
            <div className='jf-editor-header'>
              <span>Original Text</span>
              {text && <span className='jf-char-count'>{text.length} chars</span>}
            </div>
            <textarea className='jf-textarea' value={text} onChange={(e) => setText(e.target.value)} placeholder='Paste text here...' />

            <div style={{ marginTop: '12px' }}>
              <label style={{ fontSize: '12px', fontWeight: '500', marginBottom: '6px', display: 'block', color: '#94a3b8' }}>
                Target Style
              </label>
              <select value={style} onChange={(e) => setStyle(e.target.value)} style={{ width: '100%', padding: '8px', border: '1px solid #334155', borderRadius: '4px', background: '#1e293b', color: '#f1f5f9' }}>
                <option value='professional'>Professional</option>
                <option value='casual'>Casual</option>
                <option value='formal'>Formal</option>
                <option value='creative'>Creative</option>
                <option value='academic'>Academic</option>
                <option value='conversational'>Conversational</option>
              </select>
            </div>
          </div>

          <div className='jf-divider'>
            <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#94a3b8' strokeWidth='2'>
              <path d='M5 12h14M12 5l7 7-7 7' />
            </svg>
          </div>

          <div className='jf-editor-col'>
            <div className='jf-editor-header'>
              <span>{response ? 'Converted' : 'Result'}</span>
              {response && <span className='jf-char-count'>{response.styledText?.length || 0} chars</span>}
            </div>
            <pre className={`jf-output ${!response ? 'jf-output-empty' : ''}`}>
              {response ? <code>{response.styledText}</code> : <span className='jf-output-placeholder'>Converted text appears here...</span>}
            </pre>
            {response && (
              <button className={`jf-copy-btn ${copied ? 'jf-copy-success' : ''}`} onClick={handleCopy}>
                {copied ? '✓ Copied!' : 'Copy'}
              </button>
            )}
          </div>
        </div>

        {response && (
          <div className='jf-info-row'>
            <span>✅ Done</span>
            <span>·</span>
            <span>Source: {response.source}</span>
          </div>
        )}
      </div>
    </section>
  );
}
