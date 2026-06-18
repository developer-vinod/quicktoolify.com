'use client';
import { useState, useCallback } from 'react';

export default function TemperatureConverterClient() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');
  const [kelvin, setKelvin] = useState('');

  const handleCelsiusChange = useCallback((value: string) => {
    setCelsius(value);
    if (!value) {
      setFahrenheit('');
      setKelvin('');
      return;
    }

    const c = parseFloat(value);
    if (isNaN(c)) return;

    const f = (c * 9) / 5 + 32;
    const k = c + 273.15;

    setFahrenheit(f.toFixed(2));
    setKelvin(k.toFixed(2));
  }, []);

  const handleFahrenheitChange = useCallback((value: string) => {
    setFahrenheit(value);
    if (!value) {
      setCelsius('');
      setKelvin('');
      return;
    }

    const f = parseFloat(value);
    if (isNaN(f)) return;

    const c = ((f - 32) * 5) / 9;
    const k = c + 273.15;

    setCelsius(c.toFixed(2));
    setKelvin(k.toFixed(2));
  }, []);

  const handleKelvinChange = useCallback((value: string) => {
    setKelvin(value);
    if (!value) {
      setCelsius('');
      setFahrenheit('');
      return;
    }

    const k = parseFloat(value);
    if (isNaN(k)) return;

    const c = k - 273.15;
    const f = (c * 9) / 5 + 32;

    setCelsius(c.toFixed(2));
    setFahrenheit(f.toFixed(2));
  }, []);

  const handleClear = () => {
    setCelsius('');
    setFahrenheit('');
    setKelvin('');
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <button onClick={handleClear} className="jf-btn jf-btn-ghost">
            Clear All
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginTop: '20px' }}>
          {/* Celsius */}
          <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '14px' }}>
              °C (Celsius)
            </label>
            <input
              type="number"
              value={celsius}
              onChange={(e) => handleCelsiusChange(e.target.value)}
              className="jf-input"
              placeholder="Enter temperature"
              step="0.01"
            />
            <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: '#64748b' }}>
              Water freezes at 0°C
            </p>
          </div>

          {/* Fahrenheit */}
          <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '14px' }}>
              °F (Fahrenheit)
            </label>
            <input
              type="number"
              value={fahrenheit}
              onChange={(e) => handleFahrenheitChange(e.target.value)}
              className="jf-input"
              placeholder="Enter temperature"
              step="0.01"
            />
            <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: '#64748b' }}>
              Water freezes at 32°F
            </p>
          </div>

          {/* Kelvin */}
          <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '14px' }}>
              K (Kelvin)
            </label>
            <input
              type="number"
              value={kelvin}
              onChange={(e) => handleKelvinChange(e.target.value)}
              className="jf-input"
              placeholder="Enter temperature"
              step="0.01"
            />
            <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: '#64748b' }}>
              Water freezes at 273.15K
            </p>
          </div>
        </div>

        {/* Conversion formulas */}
        <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Formulas:</h4>
          <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.6' }}>
            <p style={{ margin: '4px 0' }}>°F = (°C × 9/5) + 32</p>
            <p style={{ margin: '4px 0' }}>°C = (°F - 32) × 5/9</p>
            <p style={{ margin: '4px 0' }}>K = °C + 273.15</p>
            <p style={{ margin: '4px 0' }}>°C = K - 273.15</p>
          </div>
        </div>

        {/* Common temperatures */}
        <div style={{ marginTop: '16px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
          <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Reference Points:</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', fontSize: '11px', color: '#64748b' }}>
            <div>Water Freezes: 0°C / 32°F / 273.15K</div>
            <div>Room Temp: 20°C / 68°F / 293.15K</div>
            <div>Body Temp: 37°C / 98.6°F / 310.15K</div>
            <div>Water Boils: 100°C / 212°F / 373.15K</div>
            <div>Absolute Zero: −273.15°C / −459.67°F / 0K</div>
            <div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
