'use client';
import { useState } from 'react';

const TIMEZONES = [
  { label: 'UTC', offset: 0 },
  { label: 'GMT', offset: 0 },
  { label: 'EST (US Eastern)', offset: -5 },
  { label: 'CST (US Central)', offset: -6 },
  { label: 'MST (US Mountain)', offset: -7 },
  { label: 'PST (US Pacific)', offset: -8 },
  { label: 'IST (India)', offset: 5.5 },
  { label: 'JST (Japan)', offset: 9 },
  { label: 'AEST (Australia)', offset: 10 },
  { label: 'CET (Central Europe)', offset: 1 },
  { label: 'ACAT (Singapore)', offset: 8 },
  { label: 'GST (Dubai)', offset: 4 },
];

export default function TimezoneConverterClient() {
  const now = new Date();
  const [date, setDate] = useState(now.toISOString().split('T')[0]);
  const [time, setTime] = useState(now.toTimeString().slice(0, 5));
  const [fromTz, setFromTz] = useState('UTC');
  const [toTz, setToTz] = useState('EST (US Eastern)');
  const [result, setResult] = useState('');

  const handleConvert = () => {
    const fromOffset = TIMEZONES.find(t => t.label === fromTz)?.offset || 0;
    const toOffset = TIMEZONES.find(t => t.label === toTz)?.offset || 0;

    // Parse input time
    const [hours, minutes] = time.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes;

    // Convert to UTC then to target timezone
    const utcMinutes = totalMinutes - fromOffset * 60;
    const resultMinutes = utcMinutes + toOffset * 60;

    const resultHours = Math.floor((resultMinutes % 1440) / 60);
    const resultMins = resultMinutes % 60;

    const resH = String(resultHours).padStart(2, '0');
    const resM = String(resultMins).padStart(2, '0');

    setResult(`${date} ${resH}:${resM} ${toTz}`);
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="uploader-controls-grid">
          <div className="uploader-control">
            <label htmlFor="date">Date:</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="uploader-input"
            />
          </div>

          <div className="uploader-control">
            <label htmlFor="time">Time:</label>
            <input
              id="time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="uploader-input"
            />
          </div>

          <div className="uploader-control">
            <label htmlFor="from-tz">From Timezone:</label>
            <select
              id="from-tz"
              value={fromTz}
              onChange={(e) => setFromTz(e.target.value)}
              className="uploader-input"
            >
              {TIMEZONES.map(tz => (
                <option key={tz.label} value={tz.label}>{tz.label}</option>
              ))}
            </select>
          </div>

          <div className="uploader-control">
            <label htmlFor="to-tz">To Timezone:</label>
            <select
              id="to-tz"
              value={toTz}
              onChange={(e) => setToTz(e.target.value)}
              className="uploader-input"
            >
              {TIMEZONES.map(tz => (
                <option key={tz.label} value={tz.label}>{tz.label}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleConvert}
          className="uploader-btn uploader-btn-primary"
          style={{ marginTop: '16px' }}
        >
          Convert Time
        </button>

        {result && (
          <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Result:</h3>
            <p style={{ margin: 0, fontSize: '16px', fontFamily: 'monospace', color: '#16a34a', fontWeight: 600 }}>
              {result}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
