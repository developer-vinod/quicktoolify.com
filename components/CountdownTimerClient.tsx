'use client';

import { useState, useEffect } from 'react';

export default function CountdownTimerClient() {
  const [targetDate, setTargetDate] = useState('');
  const [targetTime, setTargetTime] = useState('00:00');
  const [countdown, setCountdown] = useState<any>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!isActive || !countdown) return;

    const interval = setInterval(() => {
      const target = new Date(`${targetDate}T${targetTime}`);
      const now = new Date();
      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsActive(false);
        alert('Countdown finished!');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, targetDate, targetTime]);

  const startCountdown = () => {
    if (!targetDate) {
      alert('Please select a target date');
      return;
    }

    const target = new Date(`${targetDate}T${targetTime}`);
    if (target < new Date()) {
      alert('Target date must be in the future');
      return;
    }

    setIsActive(true);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Target Date:</label>
        <input
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          disabled={isActive}
          style={{ width: '100%', padding: '8px', marginBottom: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <input
          type="time"
          value={targetTime}
          onChange={(e) => setTargetTime(e.target.value)}
          disabled={isActive}
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button
          onClick={startCountdown}
          disabled={isActive}
          style={{
            flex: 1,
            padding: '10px',
            backgroundColor: isActive ? '#ccc' : '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isActive ? 'default' : 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          Start
        </button>
        <button
          onClick={() => setIsActive(false)}
          style={{
            flex: 1,
            padding: '10px',
            backgroundColor: '#666',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          Stop
        </button>
      </div>

      {countdown && (
        <div style={{ backgroundColor: '#f5f5f5', padding: '30px', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ef4444' }}>{countdown.days}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Days</div>
            </div>
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ef4444' }}>{countdown.hours}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Hours</div>
            </div>
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ef4444' }}>{countdown.minutes}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Minutes</div>
            </div>
            <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ef4444' }}>{countdown.seconds}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>Seconds</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
