'use client';
import { useState } from 'react';

const CASES = [
  { id: 'upper', label: 'UPPER CASE', icon: '⬆️', fn: (t: string) => t.toUpperCase() },
  { id: 'lower', label: 'lower case', icon: '⬇️', fn: (t: string) => t.toLowerCase() },
  { id: 'title', label: 'Title Case', icon: '📌', fn: (t: string) => t.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()) },
  { id: 'sentence', label: 'Sentence case', icon: '📝', fn: (t: string) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() },
  { id: 'camel', label: 'camelCase', icon: '🐪', fn: (t: string) => t.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()) },
  { id: 'pascal', label: 'PascalCase', icon: '🅿️', fn: (t: string) => t.replace(/(?:^|\s+|[^a-zA-Z0-9])(\w)/g, (_, c) => c.toUpperCase()).replace(/[^a-zA-Z0-9]/g, '') },
  { id: 'snake', label: 'snake_case', icon: '🐍', fn: (t: string) => t.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '') },
  { id: 'kebab', label: 'kebab-case', icon: '🍢', fn: (t: string) => t.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') },
  { id: 'constant', label: 'CONSTANT_CASE', icon: '🔒', fn: (t: string) => t.toUpperCase().replace(/\s+/g, '_').replace(/[^A-Z0-9_]/g, '') },
  { id: 'alternating', label: 'aLtErNaTiNg', icon: '🔀', fn: (t: string) => t.split('').map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join('') },
  { id: 'inverse', label: 'iNVERSE cASE', icon: '🔄', fn: (t: string) => t.split('').map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join('') },
  { id: 'dot', label: 'dot.case', icon: '•', fn: (t: string) => t.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z0-9.]/g, '') },
];

export default function TextCaseClient() {
  const [input, setText] = useState('');
  const [activeCase, setActiveCase] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleConvert = (id: string) => {
    setActiveCase(id);
    const fn = CASES.find(c => c.id === id)?.fn;
    if (fn) setOutput(fn(input));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output || input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="tcc-wrap">
      {/* Input */}
      <div className="tcc-editor-box">
        <div className="tcc-label">Input Text</div>
        <textarea
          value={input}
          onChange={e => { setText(e.target.value); if (activeCase) handleConvert(activeCase); }}
          placeholder="Type or paste your text here..."
          className="tcc-textarea"
          aria-label="Input text for case conversion"
        />
        <div className="tcc-chars">{input.length} characters · {input.trim() ? input.trim().split(/\s+/).length : 0} words</div>
      </div>

      {/* Case buttons */}
      <div className="tcc-cases-grid">
        {CASES.map(c => (
          <button
            key={c.id}
            onClick={() => handleConvert(c.id)}
            className={`tcc-case-btn ${activeCase === c.id ? 'tcc-active' : ''}`}
            disabled={!input.trim()}
            aria-label={`Convert to ${c.label}`}
          >
            <span>{c.icon}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      {/* Output */}
      {output && (
        <div className="tcc-output-box">
          <div className="tcc-output-header">
            <span className="tcc-output-label">
              Result — {CASES.find(c => c.id === activeCase)?.label}
            </span>
            <button onClick={handleCopy} className="tcc-copy-btn">
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
          <div className="tcc-output-text" role="textbox" aria-readonly="true">
            {output}
          </div>
        </div>
      )}
    </div>
  );
}
