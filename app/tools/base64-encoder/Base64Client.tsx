'use client';
import { useState } from 'react';

export default function Base64Client() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const process = () => {
    setError('');
    try {
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      }
    } catch {
      setError(mode === 'decode' ? 'Invalid Base64 string. Please check your input.' : 'Encoding failed. Try with simpler characters.');
      setOutput('');
    }
  };

  const swap = () => {
    setInput(output);
    setOutput('');
    setMode(mode === 'encode' ? 'decode' : 'encode');
    setError('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="b64-wrap">
      <div className="b64-mode-row">
        <button onClick={() => setMode('encode')} className={`b64-mode-btn ${mode === 'encode' ? 'b64-active' : ''}`}>🔒 Encode</button>
        <button onClick={() => setMode('decode')} className={`b64-mode-btn ${mode === 'decode' ? 'b64-active' : ''}`}>🔓 Decode</button>
      </div>

      <div className="b64-editors">
        <div className="b64-editor">
          <div className="b64-label">{mode === 'encode' ? 'Plain Text' : 'Base64 String'}</div>
          <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Paste Base64 string to decode...'} className="b64-textarea" aria-label="Input text" />
          <div className="b64-chars">{input.length} chars</div>
        </div>

        <div className="b64-center-col">
          <button onClick={process} className="b64-process-btn" disabled={!input.trim()}>
            {mode === 'encode' ? 'Encode →' : 'Decode →'}
          </button>
          <button onClick={swap} className="b64-swap-btn" title="Swap input/output">⇄ Swap</button>
        </div>

        <div className="b64-editor">
          <div className="b64-label">
            {mode === 'encode' ? 'Base64 Output' : 'Decoded Text'}
            {output && <button onClick={handleCopy} className="b64-copy">{copied ? '✓' : 'Copy'}</button>}
          </div>
          <textarea value={output} readOnly placeholder="Output appears here..." className="b64-textarea" aria-label="Output" />
          {error && <div className="b64-error">{error}</div>}
          {output && <div className="b64-chars">{output.length} chars</div>}
        </div>
      </div>
    </div>
  );
}
