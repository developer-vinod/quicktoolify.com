'use client';
import { useState, useCallback } from 'react';

function generatePassword(len: number, opts: { upper: boolean; lower: boolean; numbers: boolean; symbols: boolean; excludeAmbiguous: boolean }) {
  let chars = '';
  if (opts.upper) chars += opts.excludeAmbiguous ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (opts.lower) chars += opts.excludeAmbiguous ? 'abcdefghjkmnpqrstuvwxyz' : 'abcdefghijklmnopqrstuvwxyz';
  if (opts.numbers) chars += opts.excludeAmbiguous ? '23456789' : '0123456789';
  if (opts.symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
  if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz';
  const arr = new Uint32Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr, n => chars[n % chars.length]).join('');
}

function strength(pwd: string) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (pwd.length >= 16) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  if (score <= 2) return { label: 'Weak', color: '#ef4444', pct: 25 };
  if (score <= 4) return { label: 'Fair', color: '#f59e0b', pct: 50 };
  if (score <= 5) return { label: 'Good', color: '#3b82f6', pct: 75 };
  return { label: 'Strong', color: '#10b981', pct: 100 };
}

export default function PasswordGeneratorClient() {
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [passwords, setPasswords] = useState<string[]>([]);
  const [copied, setCopied] = useState<number | null>(null);

  const generate = useCallback(() => {
    const opts = { upper, lower, numbers, symbols, excludeAmbiguous };
    setPasswords(Array.from({ length: quantity }, () => generatePassword(length, opts)));
  }, [length, upper, lower, numbers, symbols, excludeAmbiguous, quantity]);

  const handleCopy = (pwd: string, i: number) => {
    navigator.clipboard.writeText(pwd);
    setCopied(i);
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(passwords.join('\n'));
    setCopied(-1);
    setTimeout(() => setCopied(null), 2000);
  };

  const str = passwords.length > 0 ? strength(passwords[0]) : null;

  return (
    <div className="pwgen-wrap">
      <div className="pwgen-controls">
        {/* Length */}
        <div className="pwgen-length-row">
          <label>Password Length: <strong>{length}</strong></label>
          <input type="range" min={4} max={128} value={length} onChange={e => setLength(Number(e.target.value))} className="pwgen-slider" aria-label="Password length" />
          <div className="pwgen-len-presets">
            {[8, 12, 16, 20, 32].map(l => (
              <button key={l} onClick={() => setLength(l)} className={`pwgen-preset ${length === l ? 'pwgen-preset-active' : ''}`}>{l}</button>
            ))}
          </div>
        </div>

        {/* Options */}
        <div className="pwgen-opts">
          {[
            { label: 'Uppercase (A-Z)', val: upper, set: setUpper },
            { label: 'Lowercase (a-z)', val: lower, set: setLower },
            { label: 'Numbers (0-9)', val: numbers, set: setNumbers },
            { label: 'Symbols (!@#$)', val: symbols, set: setSymbols },
            { label: 'Exclude Ambiguous (0, O, l, 1)', val: excludeAmbiguous, set: setExcludeAmbiguous },
          ].map(opt => (
            <label key={opt.label} className="pwgen-opt">
              <input type="checkbox" checked={opt.val} onChange={e => opt.set(e.target.checked)} />
              {opt.label}
            </label>
          ))}
        </div>

        {/* Quantity */}
        <div className="pwgen-qty-row">
          <label>Generate: 
            <select value={quantity} onChange={e => setQuantity(Number(e.target.value))} className="pwgen-qty-select">
              {[1, 5, 10, 20, 50].map(q => <option key={q} value={q}>{q} password{q > 1 ? 's' : ''}</option>)}
            </select>
          </label>
          <button onClick={generate} className="pwgen-btn">🔐 Generate Password{quantity > 1 ? 's' : ''}</button>
        </div>
      </div>

      {passwords.length > 0 && (
        <div className="pwgen-results">
          {str && (
            <div className="pwgen-strength">
              <span>Strength: <strong style={{ color: str.color }}>{str.label}</strong></span>
              <div className="pwgen-strength-bar">
                <div style={{ width: `${str.pct}%`, background: str.color }} />
              </div>
            </div>
          )}
          {passwords.length > 1 && (
            <button onClick={copyAll} className="pwgen-copy-all">{copied === -1 ? '✓ Copied All' : 'Copy All'}</button>
          )}
          <div className="pwgen-list">
            {passwords.map((pwd, i) => (
              <div key={i} className="pwgen-item">
                <code className="pwgen-pwd">{pwd}</code>
                <button onClick={() => handleCopy(pwd, i)} className="pwgen-copy">
                  {copied === i ? '✓' : '📋'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
