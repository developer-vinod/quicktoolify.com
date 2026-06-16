'use client';
import { useState } from 'react';

export default function SortTextClient() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [order, setOrder] = useState<'asc' | 'desc' | 'length' | 'reverse' | 'random'>('asc');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [removeDups, setRemoveDups] = useState(false);
  const [copied, setCopied] = useState(false);

  const sort = () => {
    let lines = input.split('\n');
    if (removeEmpty) lines = lines.filter(l => l.trim().length > 0);
    if (removeDups) lines = [...new Set(lines.map(l => l.trim()))];

    switch (order) {
      case 'asc':
        lines.sort((a, b) => caseSensitive ? a.localeCompare(b) : a.toLowerCase().localeCompare(b.toLowerCase()));
        break;
      case 'desc':
        lines.sort((a, b) => caseSensitive ? b.localeCompare(a) : b.toLowerCase().localeCompare(a.toLowerCase()));
        break;
      case 'length':
        lines.sort((a, b) => a.length - b.length);
        break;
      case 'reverse':
        lines.reverse();
        break;
      case 'random':
        for (let i = lines.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [lines[i], lines[j]] = [lines[j], lines[i]];
        }
        break;
    }
    setOutput(lines.join('\n'));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const ORDERS = [
    { id: 'asc', label: 'A → Z' },
    { id: 'desc', label: 'Z → A' },
    { id: 'length', label: 'By Length' },
    { id: 'reverse', label: 'Reverse' },
    { id: 'random', label: 'Shuffle' },
  ] as const;

  return (
    <div className="sort-wrap">
      <div className="sort-controls">
        <div className="sort-order-btns">
          {ORDERS.map(o => (
            <button key={o.id} onClick={() => setOrder(o.id)} className={`sort-order-btn ${order === o.id ? 'sort-active' : ''}`}>{o.label}</button>
          ))}
        </div>
        <div className="sort-opts">
          <label><input type="checkbox" checked={caseSensitive} onChange={e => setCaseSensitive(e.target.checked)} /> Case Sensitive</label>
          <label><input type="checkbox" checked={removeEmpty} onChange={e => setRemoveEmpty(e.target.checked)} /> Remove Empty</label>
          <label><input type="checkbox" checked={removeDups} onChange={e => setRemoveDups(e.target.checked)} /> Remove Duplicates</label>
        </div>
      </div>

      <div className="sort-editors">
        <div className="sort-editor">
          <div className="sort-editor-label">Input <span>{input.split('\n').length} lines</span></div>
          <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Paste lines to sort here, one per line..." className="sort-textarea" aria-label="Input text to sort" />
        </div>
        <div className="sort-center">
          <button onClick={sort} className="sort-btn" disabled={!input.trim()}>Sort →</button>
        </div>
        <div className="sort-editor">
          <div className="sort-editor-label">
            Sorted Output
            {output && <button onClick={handleCopy} className="sort-copy">{copied ? '✓' : 'Copy'}</button>}
          </div>
          <textarea value={output} readOnly placeholder="Sorted lines appear here..." className="sort-textarea" aria-label="Sorted output" />
        </div>
      </div>
    </div>
  );
}
