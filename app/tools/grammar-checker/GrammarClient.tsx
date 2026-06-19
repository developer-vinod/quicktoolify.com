'use client';
import { useState } from 'react';

export default function GrammarClient() {
  const [text, setText] = useState('');
  const [response, setResponse] = useState<{ correctedText?: string; source: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCheck = async () => {
    if (!text.trim() || text.length < 10) {
      setError('Text must be at least 10 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/groq-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Check and correct the following text for grammar, spelling, punctuation, and clarity. Return the corrected version only as plain text.\n\nText:\n${text.trim()}`,
          maxTokens: 1200,
        }),
      });

      const data = await res.json();
      if (data.text) {
        setResponse({ correctedText: data.text, source: 'AI Grammar Checker' });
      } else if (data.error) {
        throw new Error(data.error)
      } else {
        throw new Error('Failed to get corrected text')
      }
    } catch (err) {
      setError(`Error: ${err instanceof Error ? err.message : 'Unknown'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (response?.correctedText) {
      navigator.clipboard.writeText(response.correctedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className='uploader-section'>
      <div className='jf-wrapper'>
        <div className='jf-toolbar'>
          <div className='jf-toolbar-left'>
            <button className='jf-btn jf-btn-primary' onClick={handleCheck} disabled={loading || !text.trim()}>
              {loading ? 'Checking...' : 'Check Grammar'}
            </button>
          </div>
        </div>

        {error && <div className='jf-error-banner'>{error}</div>}

        <div className='jf-editors'>
          <div className='jf-editor-col'>
            <div className='jf-editor-header'>
              <span>Your Text</span>
              {text && <span className='jf-char-count'>{text.length} chars</span>}
            </div>
            <textarea className='jf-textarea' value={text} onChange={(e) => setText(e.target.value)} placeholder='Paste text to check...' />
          </div>

          <div className='jf-divider'>
            <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#94a3b8' strokeWidth='2'>
              <path d='M5 12h14M12 5l7 7-7 7' />
            </svg>
          </div>

          <div className='jf-editor-col'>
            <div className='jf-editor-header'>
              <span>{response ? 'Corrected' : 'Result'}</span>
              {response && <span className='jf-char-count'>{response.correctedText?.length || 0} chars</span>}
            </div>
            <pre className={`jf-output ${!response ? 'jf-output-empty' : ''}`}>
              {response ? <code>{response.correctedText}</code> : <span className='jf-output-placeholder'>Corrected text appears here...</span>}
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
            <span>✅ Checked</span>
            <span>·</span>
            <span>Source: {response.source}</span>
          </div>
        )}
      </div>
    </section>
  );
}
