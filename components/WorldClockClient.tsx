'use client';

import { useState, useEffect } from 'react';

const TIMEZONES = [
  { name: 'UTC', offset: 0 },
  { name: 'EST', offset: -5 },
  { name: 'CST', offset: -6 },
  { name: 'MST', offset: -7 },
  { name: 'PST', offset: -8 },
  { name: 'GMT', offset: 0 },
  { name: 'CET', offset: 1 },
  { name: 'IST', offset: 5.5 },
  { name: 'JST', offset: 9 },
  { name: 'AEST', offset: 10 },
];

export default function WorldClockClient() {
  const [times, setTimes] = useState<any[]>([]);

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const updated = TIMEZONES.map((tz) => {
        const utc = now.getTime() + now.getTimezoneOffset() * 60000;
        const date = new Date(utc + tz.offset * 3600000);
        return {
          ...tz,
          time: date.toLocaleTimeString(),
          date: date.toLocaleDateString(),
        };
      });
      setTimes(updated);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
        {times.map((tz, index) => (
          <div
            key={index}
            style={{
              backgroundColor: '#f5f5f5',
              padding: '20px',
              borderRadius: '8px',
              borderLeft: '5px solid #ef4444',
              textAlign: 'center',
            }}
          >
            <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>{tz.name}</h3>
            <div style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px', color: '#ef4444', fontFamily: 'monospace' }}>
              {tz.time}
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>{tz.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
