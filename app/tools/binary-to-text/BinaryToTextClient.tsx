'use client';
import { useState } from 'react';

export default function BinaryToTextClient() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'bin2text' | 'text2bin'>('bin2text');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const process = () => {
    setError('');
    try {
      if (mode === 'text2bin') {
        const result = input.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
        setOutput(result);
      } else {
        const cleaned = input.trim().replace(/\s+/g, ' ');
        const groups = cleaned.split(' ');
        const invalid = groups.find(g => !/^[01]{8}$/.test(g));
        if (invalid) throw new Error(`Invalid binary: "${invalid}"`);
        const result = groups.map(g => String.fromCharCode(parseInt(g, 2))).join('');
        setOutput(result);
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Invalid input';
      setError(msg);
      setOutput('');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bin-wrap">
      <div className="bin-mode-row">
        <button onClick={() => { setMode('bin2text'); setOutput(''); setError(''); }} className={`bin-mode-btn ${mode === 'bin2text' ? 'bin-active' : ''}`}>Binary → Text</button>
        <button onClick={() => { setMode('text2bin'); setOutput(''); setError(''); }} className={`bin-mode-btn ${mode === 'text2bin' ? 'bin-active' : ''}`}>Text → Binary</button>
      </div>

      <div className="bin-editors">
        <div className="bin-editor">
          <div className="bin-label">{mode === 'bin2text' ? 'Binary Input' : 'Text Input'}</div>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={mode === 'bin2text' ? 'e.g. 01001000 01100101 01101100 01101100 01101111' : 'Enter text to convert to binary...'}
            className="bin-textarea"
            aria-label="Input"
          />
        </div>
        <div className="bin-center">
          <button onClick={process} className="bin-btn" disabled={!input.trim()}>Convert →</button>
        </div>
        <div className="bin-editor">
          <div className="bin-label">
            Output
            {output && <button onClick={handleCopy} className="bin-copy">{copied ? '✓' : 'Copy'}</button>}
          </div>
          <textarea value={output} readOnly placeholder="Converted output..." className="bin-textarea" aria-label="Output" />
          {error && <div className="bin-error">⚠️ {error}</div>}
        </div>
      </div>

      <div className="bin-info">
        <p>💡 Binary format uses 8-bit groups separated by spaces. Each group represents one ASCII character (e.g., <code>01001000</code> = 'H').</p>
      </div>
    </div>
  );
}
