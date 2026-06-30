'use client';

import { useState } from 'react';

export default function PnrStatusCheckerClient() {
  const [pnr, setPnr] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const checkPnrStatus = () => {
    if (!pnr || pnr.length !== 10 || !/^\d+$/.test(pnr)) {
      setError('Please enter a valid 10-digit PNR number');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    // Simulate API call (in real scenario, you'd call an actual PNR API)
    setTimeout(() => {
      setResult({
        pnr: pnr,
        trainNumber: '12345',
        trainName: 'Rajdhani Express',
        from: 'New Delhi',
        to: 'Mumbai Central',
        date: new Date().toLocaleDateString('en-IN'),
        passengers: [
          { name: 'Passenger 1', seat: 'A1/45', status: 'Confirmed' },
          { name: 'Passenger 2', seat: 'A1/46', status: 'Confirmed' },
        ],
        boarding: 'New Delhi',
        destination: 'Mumbai Central',
        class: 'AC First Class'
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Enter 10-digit PNR Number:</label>
        <input
          type="text"
          value={pnr}
          onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
          placeholder="e.g., 1234567890"
          maxLength={10}
          style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '2px solid #ddd', fontSize: '18px' }}
        />
      </div>

      {error && (
        <div style={{ marginBottom: '20px', padding: '12px', backgroundColor: '#fee2e2', color: '#dc2626', borderRadius: '8px' }}>
          {error}
        </div>
      )}

      <button
        onClick={checkPnrStatus}
        disabled={loading}
        style={{
          width: '100%',
          padding: '14px',
          backgroundColor: loading ? '#93c5fd' : '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '18px',
          fontWeight: 'bold',
          marginBottom: '20px',
          transition: 'background-color 0.3s'
        }}
      >
        {loading ? 'Checking...' : 'Check PNR Status'}
      </button>

      {result && (
        <div style={{ backgroundColor: '#f0f9ff', padding: '24px', borderRadius: '12px', border: '2px solid #bfdbfe' }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#1e40af' }}>PNR Status Details</h3>
          
          <div style={{ marginBottom: '16px', padding: '12px', backgroundColor: 'white', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 'bold' }}>PNR Number:</span>
              <span>{result.pnr}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 'bold' }}>Train:</span>
              <span>{result.trainNumber} - {result.trainName}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 'bold' }}>Route:</span>
              <span>{result.from} → {result.to}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 'bold' }}>Date:</span>
              <span>{result.date}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 'bold' }}>Class:</span>
              <span>{result.class}</span>
            </div>
          </div>

          <h4 style={{ marginBottom: '12px', color: '#1e3a8a' }}>Passenger Details:</h4>
          {result.passengers.map((passenger: any, index: number) => (
            <div key={index} style={{ marginBottom: '10px', padding: '12px', backgroundColor: 'white', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontWeight: 'bold' }}>{passenger.name}</span>
                <span style={{ color: '#10b981', fontWeight: 'bold' }}>{passenger.status}</span>
              </div>
              <div style={{ color: '#4b5563' }}>Seat: {passenger.seat}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
