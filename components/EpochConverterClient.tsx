'use client';

import { useState } from 'react';

export default function EpochConverterClient() {
  const [epoch, setEpoch] = useState('');
  const [dateString, setDateString] = useState('');
  const [result, setResult] = useState<any>(null);

  const convertEpochToDate = () => {
    if (!epoch) {
      alert('Please enter epoch timestamp');
      return;
    }

    const ms = epoch.length > 10 ? parseInt(epoch) : parseInt(epoch) * 1000;
    const date = new Date(ms);
    setResult({ type: 'epochToDate', date: date.toLocaleString(), iso: date.toISOString() });
  };

  const convertDateToEpoch = () => {
    if (!dateString) {
      alert('Please enter a date');
      return;
    }

    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      alert('Invalid date format');
      return;
    }

    const epochSeconds = Math.floor(date.getTime() / 1000);
    const epochMs = date.getTime();
    setResult({ type: 'dateToEpoch', epochSeconds, epochMs });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
        <h3>Epoch to Date</h3>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Epoch Timestamp (seconds or milliseconds):</label>
          <input
            type="text"
            value={epoch}
            onChange={(e) => setEpoch(e.target.value)}
            placeholder="e.g., 1719835200 or 1719835200000"
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>
        <button
          onClick={convertEpochToDate}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          Convert to Date
        </button>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h3>Date to Epoch</h3>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Date & Time:</label>
          <input
            type="datetime-local"
            value={dateString}
            onChange={(e) => setDateString(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
          />
        </div>
        <button
          onClick={convertDateToEpoch}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          Convert to Epoch
        </button>
      </div>

      {result && (
        <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          {result.type === 'epochToDate' ? (
            <>
              <p><strong>Local Time:</strong> {result.date}</p>
              <p><strong>ISO:</strong> {result.iso}</p>
            </>
          ) : (
            <>
              <p><strong>Epoch (Seconds):</strong> {result.epochSeconds}</p>
              <p><strong>Epoch (Milliseconds):</strong> {result.epochMs}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
