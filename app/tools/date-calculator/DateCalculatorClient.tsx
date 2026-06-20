'use client';
import { useState } from 'react';

export default function DateCalculatorClient() {
  const [mode, setMode] = useState<'between' | 'add' | 'subtract'>('between');
  const [date1, setDate1] = useState(new Date().toISOString().split('T')[0]);
  const [date2, setDate2] = useState(new Date().toISOString().split('T')[0]);
  const [days, setDays] = useState(30);
  const [result, setResult] = useState('');

  const handleCalculate = () => {
    if (mode === 'between') {
      const d1 = new Date(date1);
      const d2 = new Date(date2);
      const diff = Math.abs((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
      setResult(`${Math.round(diff)} days between ${date1} and ${date2}`);
    } else if (mode === 'add') {
      const d = new Date(date1);
      d.setDate(d.getDate() + days);
      setResult(`${days} days added to ${date1} = ${d.toISOString().split('T')[0]}`);
    } else {
      const d = new Date(date1);
      d.setDate(d.getDate() - days);
      setResult(`${days} days subtracted from ${date1} = ${d.toISOString().split('T')[0]}`);
    }
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="uploader-controls-grid">
          <div className="uploader-control">
            <label htmlFor="mode">Calculate:</label>
            <select
              id="mode"
              value={mode}
              onChange={(e) => setMode(e.target.value as any)}
              className="uploader-input"
            >
              <option value="between">Days Between Two Dates</option>
              <option value="add">Add Days to Date</option>
              <option value="subtract">Subtract Days from Date</option>
            </select>
          </div>

          {mode === 'between' ? (
            <>
              <div className="uploader-control">
                <label htmlFor="date1">Start Date:</label>
                <input
                  id="date1"
                  type="date"
                  value={date1}
                  onChange={(e) => setDate1(e.target.value)}
                  className="uploader-input"
                />
              </div>
              <div className="uploader-control">
                <label htmlFor="date2">End Date:</label>
                <input
                  id="date2"
                  type="date"
                  value={date2}
                  onChange={(e) => setDate2(e.target.value)}
                  className="uploader-input"
                />
              </div>
            </>
          ) : (
            <>
              <div className="uploader-control">
                <label htmlFor="start-date">Date:</label>
                <input
                  id="start-date"
                  type="date"
                  value={date1}
                  onChange={(e) => setDate1(e.target.value)}
                  className="uploader-input"
                />
              </div>
              <div className="uploader-control">
                <label htmlFor="day-count">Days:</label>
                <input
                  id="day-count"
                  type="number"
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="uploader-input"
                />
              </div>
            </>
          )}
        </div>

        <button
          onClick={handleCalculate}
          className="uploader-btn uploader-btn-primary"
          style={{ marginTop: '16px' }}
        >
          Calculate
        </button>

        {result && (
          <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Result:</h3>
            <p style={{ margin: 0, fontSize: '15px', color: '#16a34a', fontWeight: 600 }}>
              {result}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
