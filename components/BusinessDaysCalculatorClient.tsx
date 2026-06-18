'use client';

import { useState } from 'react';

export default function BusinessDaysCalculatorClient() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [result, setResult] = useState<any>(null);

  const calculateBusinessDays = () => {
    if (!startDate || !endDate) {
      alert('Please enter both dates');
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start > end) {
      alert('End date must be after start date');
      return;
    }

    let businessDays = 0;
    let totalDays = 0;
    const current = new Date(start);

    while (current <= end) {
      const dayOfWeek = current.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        businessDays++;
      }
      totalDays++;
      current.setDate(current.getDate() + 1);
    }

    const weekendDays = totalDays - businessDays;
    setResult({ businessDays, weekendDays, totalDays });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Start Date:</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>End Date:</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      </div>

      <button
        onClick={calculateBusinessDays}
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
          marginBottom: '20px',
        }}
      >
        Calculate Business Days
      </button>

      {result && (
        <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          <h3 style={{ margin: '0 0 15px 0' }}>Results:</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            <div><strong>Business Days:</strong> {result.businessDays}</div>
            <div><strong>Weekend Days:</strong> {result.weekendDays}</div>
            <div style={{ gridColumn: '1 / -1' }}><strong>Total Days:</strong> {result.totalDays}</div>
          </div>
        </div>
      )}
    </div>
  );
}
