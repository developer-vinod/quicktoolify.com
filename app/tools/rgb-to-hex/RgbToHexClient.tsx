'use client';
import { useState } from 'react';

function toHex(n: number) { return Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0').toUpperCase(); }
function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) { case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break; case g: h = ((b - r) / d + 2) / 6; break; case b: h = ((r - g) / d + 4) / 6; break; }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export default function RgbToHexClient() {
  const [r, setR] = useState(79); const [g, setG] = useState(70); const [b, setB] = useState(229);
  const [copied, setCopied] = useState('');

  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  const hsl = rgbToHsl(r, g, b);

  const copy = (text: string, key: string) => { navigator.clipboard.writeText(text); setCopied(key); setTimeout(() => setCopied(''), 2000); };

  const Slider = ({ label, val, set, color }: { label: string; val: number; set: (n: number) => void; color: string }) => (
    <div className="rgb-slider-row">
      <label className="rgb-slider-label" style={{ color }}>{label}</label>
      <input type="range" min={0} max={255} value={val} onChange={e => set(Number(e.target.value))} className="rgb-slider" style={{ accentColor: color }} aria-label={`${label} value`} />
      <input type="number" min={0} max={255} value={val} onChange={e => set(Math.max(0, Math.min(255, Number(e.target.value))))} className="rgb-num-input" aria-label={`${label} number`} />
    </div>
  );

  return (
    <div className="clr-wrap">
      <div className="clr-input-row">
        <div className="clr-preview-box">
          <div className="clr-swatch" style={{ background: hex }} />
          <input type="color" value={hex} onChange={e => { const v = e.target.value; setR(parseInt(v.slice(1,3),16)); setG(parseInt(v.slice(3,5),16)); setB(parseInt(v.slice(5,7),16)); }} className="clr-color-input" aria-label="Color picker" />
        </div>
        <div style={{ flex: 1 }}>
          <Slider label="Red (R)" val={r} set={setR} color="#ef4444" />
          <Slider label="Green (G)" val={g} set={setG} color="#10b981" />
          <Slider label="Blue (B)" val={b} set={setB} color="#3b82f6" />
        </div>
      </div>

      <div className="clr-results">
        {[
          { label: 'HEX', value: hex, key: 'hex' },
          { label: 'RGB', value: `rgb(${r}, ${g}, ${b})`, key: 'rgb' },
          { label: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, key: 'hsl' },
          { label: 'CSS Filter', value: `brightness(${Math.round(hsl.l/50*100)}%)`, key: 'filter' },
        ].map(f => (
          <div key={f.key} className="clr-result-row">
            <span className="clr-result-label">{f.label}</span>
            <code className="clr-result-value">{f.value}</code>
            <button onClick={() => copy(f.value, f.key)} className="clr-copy-btn">{copied === f.key ? '✓' : 'Copy'}</button>
          </div>
        ))}
        <div className="clr-info-bar">
          <span>R: <strong>{r}</strong></span><span>G: <strong>{g}</strong></span><span>B: <strong>{b}</strong></span>
          <span>H: <strong>{hsl.h}°</strong></span><span>S: <strong>{hsl.s}%</strong></span><span>L: <strong>{hsl.l}%</strong></span>
        </div>
      </div>
    </div>
  );
}
