'use client';

import { useState } from 'react';

export default function AttendanceCalculatorClient() {
  const [totalDays, setTotalDays] = useState(20);
  const [presentDays, setPresentDays] = useState(18);
  const [result, setResult] = useState<any>(null);

  const calculateAttendance = () => {
    if (presentDays < 0 || totalDays < 0 || presentDays > totalDays) {
      alert('Invalid values. Present days must be less than or equal to total days.');
      return;
    }

    const percentage = (presentDays / totalDays) * 100;
    const absentDays = totalDays - presentDays;
    const neededForTarget = Math.ceil((0.75 * totalDays - presentDays) / (1 - 0.75));

    setResult({
      percentage: percentage.toFixed(2),
      absentDays,
      passStatus: percentage >= 75 ? 'Pass ✓' : 'Fail ✗',
      neededForTarget: Math.max(0, neededForTarget),
    });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Total Days: {totalDays}
        </label>
        <input
          type="range"
          value={totalDays}
          onChange={(e) => setTotalDays(parseInt(e.target.value))}
          min="1"
          max="366"
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Present Days: {presentDays}
        </label>
        <input
          type="range"
          value={presentDays}
          onChange={(e) => setPresentDays(parseInt(e.target.value))}
          min="0"
          max={totalDays}
          style={{ width: '100%' }}
        />
      </div>

      <button
        onClick={calculateAttendance}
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
        Calculate Attendance
      </button>

      {result && (
        <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
          <div style={{ marginBottom: '15px' }}>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#ef4444', marginBottom: '8px' }}>
              {result.percentage}%
            </div>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: result.percentage >= 75 ? '#16a34a' : '#dc2626' }}>
              {result.passStatus}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginBottom: '15px' }}>
            <div><strong>Present:</strong> {presentDays}</div>
            <div><strong>Absent:</strong> {result.absentDays}</div>
            <div style={{ gridColumn: '1 / -1' }}><strong>Total Days:</strong> {totalDays}</div>
          </div>

          {result.percentage < 75 && (
            <div style={{ padding: '10px', backgroundColor: '#fff', borderRadius: '4px', borderLeft: '4px solid #ef4444' }}>
              <strong>Days needed to reach 75%:</strong> {result.neededForTarget}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
