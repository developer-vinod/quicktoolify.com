'use client';
import { useState, useEffect } from 'react';

function formatDate(d: Date) {
  return {
    local: d.toLocaleString(),
    utc: d.toUTCString(),
    iso: d.toISOString(),
    date: d.toLocaleDateString(),
    time: d.toLocaleTimeString(),
    relative: getRelative(d),
  };
}

function getRelative(d: Date) {
  const diff = Math.floor((Date.now() - d.getTime()) / 1000);
  if (Math.abs(diff) < 60) return `${Math.abs(diff)} seconds ${diff >= 0 ? 'ago' : 'from now'}`;
  if (Math.abs(diff) < 3600) return `${Math.floor(Math.abs(diff)/60)} minutes ${diff >= 0 ? 'ago' : 'from now'}`;
  if (Math.abs(diff) < 86400) return `${Math.floor(Math.abs(diff)/3600)} hours ${diff >= 0 ? 'ago' : 'from now'}`;
  return `${Math.floor(Math.abs(diff)/86400)} days ${diff >= 0 ? 'ago' : 'from now'}`;
}

export default function UnixTimestampClient() {
  const [timestamp, setTimestamp] = useState('');
  const [dateInput, setDateInput] = useState('');
  const [currentTs, setCurrentTs] = useState(0);
  const [copied, setCopied] = useState('');
  const [mode, setMode] = useState<'ts2date' | 'date2ts'>('ts2date');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTs(Math.floor(Date.now() / 1000)), 1000);
    setCurrentTs(Math.floor(Date.now() / 1000));
    return () => clearInterval(timer);
  }, []);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  };

  // Timestamp to Date result
  const tsResult = (() => {
    if (!timestamp.trim()) return null;
    const ts = parseInt(timestamp);
    if (isNaN(ts)) return { error: 'Invalid timestamp' };
    const ms = ts > 9999999999 ? ts : ts * 1000;
    try { const d = new Date(ms); if (isNaN(d.getTime())) return { error: 'Invalid timestamp' }; return formatDate(d); }
    catch { return { error: 'Conversion failed' }; }
  })();

  // Date to Timestamp result
  const dateResult = (() => {
    if (!dateInput.trim()) return null;
    try {
      const d = new Date(dateInput);
      if (isNaN(d.getTime())) return null;
      return { seconds: Math.floor(d.getTime() / 1000), ms: d.getTime() };
    } catch { return null; }
  })();

  return (
    <div className="ts-wrap">
      {/* Live current timestamp */}
      <div className="ts-live-bar">
        <span className="ts-live-label">⏱️ Current Unix Timestamp</span>
        <span className="ts-live-value">{currentTs}</span>
        <button onClick={() => copy(String(currentTs), 'live')} className="ts-copy-sm">{copied === 'live' ? '✓' : 'Copy'}</button>
      </div>

      {/* Mode switch */}
      <div className="ts-mode-row">
        <button onClick={() => setMode('ts2date')} className={`ts-mode-btn ${mode === 'ts2date' ? 'ts-active' : ''}`}>Timestamp → Date</button>
        <button onClick={() => setMode('date2ts')} className={`ts-mode-btn ${mode === 'date2ts' ? 'ts-active' : ''}`}>Date → Timestamp</button>
      </div>

      {mode === 'ts2date' ? (
        <div className="ts-section">
          <label className="ts-field-label">Enter Unix Timestamp (seconds or milliseconds)</label>
          <div className="ts-input-row">
            <input type="number" value={timestamp} onChange={e => setTimestamp(e.target.value)} placeholder="e.g. 1700000000" className="ts-input" aria-label="Unix timestamp input" />
            <button onClick={() => setTimestamp(String(currentTs))} className="ts-now-btn">Use Now</button>
          </div>
          {tsResult && !('error' in tsResult) && (
            <div className="ts-results">
              {[
                { label: 'Local Date/Time', value: tsResult.local, key: 'local' },
                { label: 'UTC', value: tsResult.utc, key: 'utc' },
                { label: 'ISO 8601', value: tsResult.iso, key: 'iso' },
                { label: 'Date Only', value: tsResult.date, key: 'date' },
                { label: 'Time Only', value: tsResult.time, key: 'time' },
                { label: 'Relative', value: tsResult.relative, key: 'rel' },
              ].map(f => (
                <div key={f.key} className="ts-result-row">
                  <span className="ts-result-label">{f.label}</span>
                  <span className="ts-result-value">{f.value}</span>
                  <button onClick={() => copy(f.value, f.key)} className="ts-copy-sm">{copied === f.key ? '✓' : 'Copy'}</button>
                </div>
              ))}
            </div>
          )}
          {tsResult && 'error' in tsResult && <div className="ts-error">⚠️ {tsResult.error}</div>}
        </div>
      ) : (
        <div className="ts-section">
          <label className="ts-field-label">Enter Date & Time</label>
          <input type="datetime-local" value={dateInput} onChange={e => setDateInput(e.target.value)} className="ts-date-input" aria-label="Date time input" />
          {dateResult && (
            <div className="ts-results">
              <div className="ts-result-row">
                <span className="ts-result-label">Unix Timestamp (sec)</span>
                <span className="ts-result-value">{dateResult.seconds}</span>
                <button onClick={() => copy(String(dateResult.seconds), 'sec')} className="ts-copy-sm">{copied === 'sec' ? '✓' : 'Copy'}</button>
              </div>
              <div className="ts-result-row">
                <span className="ts-result-label">Unix Timestamp (ms)</span>
                <span className="ts-result-value">{dateResult.ms}</span>
                <button onClick={() => copy(String(dateResult.ms), 'ms')} className="ts-copy-sm">{copied === 'ms' ? '✓' : 'Copy'}</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
