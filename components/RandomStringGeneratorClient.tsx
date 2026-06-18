'use client';

import { useState } from 'react';

export default function RandomStringGeneratorClient() {
  const [length, setLength] = useState(16);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSpecial, setIncludeSpecial] = useState(true);
  const [generatedStrings, setGeneratedStrings] = useState<string[]>([]);

  const generateStrings = () => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let chars = uppercase + lowercase;
    if (includeNumbers) chars += numbers;
    if (includeSpecial) chars += special;

    const strings = Array.from({ length: 5 }, () => {
      let str = '';
      for (let i = 0; i < length; i++) {
        str += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return str;
    });

    setGeneratedStrings(strings);
  };

  const copyToClipboard = (str: string) => {
    navigator.clipboard.writeText(str);
    alert('Copied to clipboard!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          String Length: {length}
        </label>
        <input
          type="range"
          value={length}
          onChange={(e) => setLength(parseInt(e.target.value))}
          min="8"
          max="128"
          style={{ width: '100%' }}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
            style={{ marginRight: '8px' }}
          />
          Include Numbers
        </label>
        <label style={{ display: 'flex', alignItems: 'center' }}>
          <input
            type="checkbox"
            checked={includeSpecial}
            onChange={(e) => setIncludeSpecial(e.target.checked)}
            style={{ marginRight: '8px' }}
          />
          Include Special Characters
        </label>
      </div>

      <button
        onClick={generateStrings}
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
        Generate Strings
      </button>

      {generatedStrings.length > 0 && (
        <div>
          {generatedStrings.map((str, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#f5f5f5',
                padding: '12px',
                marginBottom: '10px',
                borderRadius: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <code style={{ flex: 1 }}>{str}</code>
              <button
                onClick={() => copyToClipboard(str)}
                style={{
                  padding: '5px 10px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  marginLeft: '10px',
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
