'use client';
import { useState } from 'react';

export default function RemoveDuplicatesClient() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimLines, setTrimLines] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [sorted, setSorted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [processed, setProcessed] = useState(false);

  const process = () => {
    let lines = input.split('\n');
    if (trimLines) lines = lines.map(l => l.trim());
    if (removeEmpty) lines = lines.filter(l => l.length > 0);
    const seen = new Set<string>();
    lines = lines.filter(l => {
      const key = caseSensitive ? l : l.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    if (sorted) lines.sort((a, b) => a.localeCompare(b));
    setOutput(lines.join('\n'));
    setProcessed(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputLines = input.split('\n').length;
  const outputLines = output ? output.split('\n').filter(Boolean).length : 0;
  const removed = processed ? Math.max(0, inputLines - outputLines) : 0;

  return (
    <div className="rdup-wrap">
      <div className="rdup-options">
        {[
          { label: 'Case Sensitive', val: caseSensitive, set: setCaseSensitive },
          { label: 'Trim Whitespace', val: trimLines, set: setTrimLines },
          { label: 'Remove Empty Lines', val: removeEmpty, set: setRemoveEmpty },
          { label: 'Sort Lines A-Z', val: sorted, set: setSorted },
        ].map(opt => (
          <label key={opt.label} className="rdup-option">
            <input type="checkbox" checked={opt.val} onChange={e => opt.set(e.target.checked)} />
            {opt.label}
          </label>
        ))}
      </div>

      <div className="rdup-editors">
        <div className="rdup-editor">
          <div className="rdup-editor-label">Input <span>{inputLines} lines</span></div>
          <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Paste lines with duplicates here..." className="rdup-textarea" aria-label="Input text" />
        </div>
        <div className="rdup-center">
          <button onClick={process} className="rdup-btn" disabled={!input.trim()}>
            Remove Duplicates →
          </button>
          {processed && <div className="rdup-stat">🗑️ {removed} duplicates removed</div>}
        </div>
        <div className="rdup-editor">
          <div className="rdup-editor-label">
            Output <span>{outputLines} lines</span>
            {output && <button onClick={handleCopy} className="rdup-copy">{copied ? '✓ Copied' : 'Copy'}</button>}
          </div>
          <textarea value={output} readOnly placeholder="Clean output will appear here..." className="rdup-textarea" aria-label="Output text" />
        </div>
      </div>
    </div>
  );
}
