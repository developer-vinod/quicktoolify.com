'use client';

import { useState } from 'react';

const STREETS = ['Oak', 'Maple', 'Pine', 'Elm', 'Cherry', 'Apple', 'Birch', 'Cedar', 'Main', 'Second', 'Third', 'Fourth', 'Fifth', 'Park', 'School', 'River', 'Valley'];
const CITIES = ['Springfield', 'Riverside', 'Mountain View', 'Lakewood', 'Sunnyville', 'Meadowbrook', 'Pinecrest', 'Oakdale', 'Harbor Heights', 'Valley View'];
const STATES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa'];
const COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'France', 'Japan', 'Brazil', 'Mexico', 'India'];

export default function RandomAddressGeneratorClient() {
  const [addresses, setAddresses] = useState<any[]>([]);
  const [count, setCount] = useState(5);

  const generateAddresses = () => {
    const generated = Array.from({ length: parseInt(count.toString()) }, () => ({
      street: `${Math.floor(Math.random() * 9999) + 1} ${STREETS[Math.floor(Math.random() * STREETS.length)]} Street`,
      city: CITIES[Math.floor(Math.random() * CITIES.length)],
      state: STATES[Math.floor(Math.random() * STATES.length)],
      zip: String(Math.floor(Math.random() * 90000) + 10000),
      country: COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)],
    }));
    setAddresses(generated);
  };

  const copyAddress = (addr: any) => {
    const text = `${addr.street}\n${addr.city}, ${addr.state} ${addr.zip}\n${addr.country}`;
    navigator.clipboard.writeText(text);
    alert('Address copied!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Number of Addresses:
        </label>
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(Math.min(50, Math.max(1, parseInt(e.target.value) || 1)))}
          min="1"
          max="50"
          style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      </div>

      <button
        onClick={generateAddresses}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: '#6b21a8',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold',
          marginBottom: '20px',
        }}
      >
        Generate Addresses
      </button>

      {addresses.length > 0 && (
        <div>
          {addresses.map((addr, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#f5f5f5',
                padding: '15px',
                marginBottom: '10px',
                borderRadius: '4px',
                borderLeft: '4px solid #6b21a8',
              }}
            >
              <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>{addr.street}</p>
              <p style={{ margin: '0 0 8px 0' }}>{addr.city}, {addr.state} {addr.zip}</p>
              <p style={{ margin: '0', color: '#666' }}>{addr.country}</p>
              <button
                onClick={() => copyAddress(addr)}
                style={{
                  marginTop: '10px',
                  padding: '5px 10px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                }}
              >
                Copy
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
