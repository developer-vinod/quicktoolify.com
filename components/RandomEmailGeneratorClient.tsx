'use client';

import { useState } from 'react';

const DOMAINS = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'cloud.com', 'mail.com', 'tempmail.com'];
const ADJECTIVES = ['quick', 'lazy', 'smart', 'cool', 'happy', 'super', 'mega', 'ultra', 'swift', 'bright'];
const NOUNS = ['fox', 'eagle', 'tiger', 'dragon', 'phoenix', 'wizard', 'ninja', 'pirate', 'knight', 'sage'];

export default function RandomEmailGeneratorClient() {
  const [emails, setEmails] = useState<string[]>([]);
  const [count, setCount] = useState(5);

  const generateEmails = () => {
    const generated = Array.from({ length: parseInt(count.toString()) }, () => {
      const adjective = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
      const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
      const number = Math.floor(Math.random() * 1000);
      const domain = DOMAINS[Math.floor(Math.random() * DOMAINS.length)];
      return `${adjective}${noun}${number}@${domain}`;
    });
    setEmails(generated);
  };

  const copyAllEmails = () => {
    navigator.clipboard.writeText(emails.join('\n'));
    alert('All emails copied!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Number of Emails:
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
        onClick={generateEmails}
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
        Generate Emails
      </button>

      {emails.length > 0 && (
        <>
          <div style={{ marginBottom: '20px' }}>
            {emails.map((email, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#f5f5f5',
                  padding: '12px',
                  marginBottom: '8px',
                  borderRadius: '4px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>{email}</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(email);
                    alert('Copied!');
                  }}
                  style={{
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

          <button
            onClick={copyAllEmails}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#16a34a',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Copy All Emails
          </button>
        </>
      )}
    </div>
  );
}
