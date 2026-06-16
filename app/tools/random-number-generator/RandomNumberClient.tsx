'use client';
import { useState } from 'react';

export default function RandomNumberClient() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [quantity, setQuantity] = useState(1);
  const [allowDupes, setAllowDupes] = useState(true);
  const [sorted, setSorted] = useState(false);
  const [results, setResults] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const generate = () => {
    setError('');
    if (min >= max) { setError('Min must be less than Max.'); return; }
    if (!allowDupes && quantity > (max - min + 1)) {
      setError(`Cannot generate ${quantity} unique numbers between ${min} and ${max}.`); return;
    }
    const range = max - min + 1;
    let nums: number[] = [];
    if (!allowDupes) {
      const pool = Array.from({ length: range }, (_, i) => min + i);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      nums = pool.slice(0, quantity);
    } else {
      nums = Array.from({ length: quantity }, () => Math.floor(Math.random() * range) + min);
    }
    if (sorted) nums.sort((a, b) => a - b);
    setResults(nums);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(results.join(', '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rng-wrap">
      <div className="rng-controls">
        <div className="rng-range-row">
          <label className="rng-label">
            Min
            <input type="number" value={min} onChange={e => setMin(Number(e.target.value))} className="rng-input" aria-label="Minimum value" />
          </label>
          <span className="rng-dash">—</span>
          <label className="rng-label">
            Max
            <input type="number" value={max} onChange={e => setMax(Number(e.target.value))} className="rng-input" aria-label="Maximum value" />
          </label>
          <label className="rng-label">
            Quantity
            <input type="number" min={1} max={1000} value={quantity} onChange={e => setQuantity(Math.max(1, Math.min(1000, Number(e.target.value))))} className="rng-input" aria-label="Quantity of numbers" />
          </label>
        </div>
        <div className="rng-opts">
          <label><input type="checkbox" checked={allowDupes} onChange={e => setAllowDupes(e.target.checked)} /> Allow Duplicates</label>
          <label><input type="checkbox" checked={sorted} onChange={e => setSorted(e.target.checked)} /> Sort Results</label>
        </div>
        {error && <div className="rng-error">⚠️ {error}</div>}
        <button onClick={generate} className="rng-btn">🎲 Generate {quantity > 1 ? `${quantity} Numbers` : 'Number'}</button>
      </div>

      {results.length > 0 && (
        <div className="rng-results">
          {results.length === 1 ? (
            <div className="rng-single">{results[0]}</div>
          ) : (
            <div className="rng-multi">
              {results.map((n, i) => <span key={i} className="rng-num">{n}</span>)}
            </div>
          )}
          <button onClick={handleCopy} className="rng-copy-btn">{copied ? '✓ Copied!' : 'Copy All Numbers'}</button>
        </div>
      )}
    </div>
  );
}
