'use client';
import { useState, useCallback } from 'react';

const SAMPLE = `QuickToolify is your ultimate destination for free online tools. Whether you need to compress images, convert PDFs, remove backgrounds, or generate AI art — everything is here. No signup, no watermark, 100% free forever. Our AI-powered tools deliver instant results with enterprise-grade security. Your files are never stored and deleted immediately after use.`;

export default function WordCounterClient() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const stats = useCallback(() => {
    const t = text.trim();
    if (!t) return { words: 0, chars: 0, charsNoSpace: 0, sentences: 0, paragraphs: 0, readTime: '0 sec', speakTime: '0 sec', lines: 0, unique: 0 };
    const words = t.split(/\s+/).filter(Boolean);
    const sentences = t.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
    const readTime = Math.ceil(words.length / 200);
    const speakTime = Math.ceil(words.length / 130);
    const unique = new Set(words.map(w => w.toLowerCase().replace(/[^a-z]/g, ''))).size;
    return {
      words: words.length,
      chars: text.length,
      charsNoSpace: text.replace(/\s/g, '').length,
      sentences: sentences.length,
      paragraphs: paragraphs.length || (t.length > 0 ? 1 : 0),
      readTime: readTime < 1 ? '< 1 min' : `${readTime} min`,
      speakTime: speakTime < 1 ? '< 1 min' : `${speakTime} min`,
      lines: text.split('\n').length,
      unique,
    };
  }, [text]);

  const s = stats();

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => setText('');
  const handleSample = () => setText(SAMPLE);

  // Top keywords
  const topKeywords = (() => {
    if (!text.trim()) return [];
    const stopWords = new Set(['the','a','an','is','in','on','at','to','for','of','and','or','but','it','this','that','with','are','was','were','be','been','being','have','has','had','do','does','did','will','would','could','should','may','might','shall','can','not','no','so','if','as','by','from','up','about','into','through','during','before','after','above','below','between','each','few','more','most','other','some','such','than','then','there','they','we','you','he','she','his','her','its','our','their','what','which','who','when','where','how','your']);
    const words = text.toLowerCase().split(/\W+/).filter(w => w.length > 2 && !stopWords.has(w));
    const freq: Record<string, number> = {};
    words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
    return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
  })();

  return (
    <div className="wc-wrap">
      {/* Stats bar */}
      <div className="wc-stats-bar">
        {[
          { label: 'Words', val: s.words },
          { label: 'Characters', val: s.chars },
          { label: 'No Spaces', val: s.charsNoSpace },
          { label: 'Sentences', val: s.sentences },
          { label: 'Paragraphs', val: s.paragraphs },
          { label: 'Lines', val: s.lines },
          { label: 'Unique Words', val: s.unique },
        ].map((item, i) => (
          <div key={i} className="wc-stat">
            <strong>{item.val.toLocaleString()}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Read/Speak time */}
      <div className="wc-time-bar">
        <span>📖 Reading time: <strong>{s.readTime}</strong></span>
        <span>🎙️ Speaking time: <strong>{s.speakTime}</strong></span>
        <span>📝 Avg word length: <strong>{s.words > 0 ? (s.charsNoSpace / s.words).toFixed(1) : '0'} chars</strong></span>
      </div>

      {/* Textarea */}
      <div className="wc-editor-wrap">
        <div className="wc-toolbar">
          <span className="wc-toolbar-label">Type or paste your text below</span>
          <div className="wc-toolbar-btns">
            <button onClick={handleSample} className="wc-btn wc-btn-ghost">Load Sample</button>
            <button onClick={handleCopy} className="wc-btn wc-btn-ghost" disabled={!text}>
              {copied ? '✓ Copied' : 'Copy'}
            </button>
            <button onClick={handleClear} className="wc-btn wc-btn-danger" disabled={!text}>Clear</button>
          </div>
        </div>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Start typing or paste your content here to count words, characters, sentences and more..."
          className="wc-textarea"
          spellCheck={false}
          aria-label="Text input for word counting"
        />
        <div className="wc-footer-bar">
          <span>{s.words} words · {s.chars} chars</span>
        </div>
      </div>

      {/* Top Keywords */}
      {topKeywords.length > 0 && (
        <div className="wc-keywords">
          <h3 className="wc-keywords-title">Top Keywords</h3>
          <div className="wc-keywords-grid">
            {topKeywords.map(([word, count]) => (
              <div key={word} className="wc-keyword-item">
                <span className="wc-kw-word">{word}</span>
                <span className="wc-kw-count">{count}×</span>
                <div className="wc-kw-bar" style={{ width: `${Math.min(100, (count / (topKeywords[0][1])) * 100)}%` }} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
