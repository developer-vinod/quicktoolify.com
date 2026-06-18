'use client';

import { useState } from 'react';

const QUOTES = [
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'Innovation distinguishes between a leader and a follower.', author: 'Steve Jobs' },
  { text: 'Life is what happens when you are busy making other plans.', author: 'John Lennon' },
  { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
  { text: 'It is during our darkest moments that we must focus to see the light.', author: 'Aristotle' },
  { text: 'The only impossible journey is the one you never begin.', author: 'Tony Robbins' },
  { text: 'Success is not final, failure is not fatal.', author: 'Winston Churchill' },
  { text: 'Life is either a daring adventure or nothing at all.', author: 'Helen Keller' },
  { text: 'You miss 100% of the shots you do not take.', author: 'Wayne Gretzky' },
  { text: 'The best time to plant a tree was 20 years ago. The second best time is now.', author: 'Chinese Proverb' },
];

export default function RandomQuoteGeneratorClient() {
  const [quote, setQuote] = useState<{ text: string; author: string } | null>(null);

  const generateQuote = () => {
    const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setQuote(randomQuote);
  };

  const copyQuote = () => {
    if (quote) {
      navigator.clipboard.writeText(`"${quote.text}" - ${quote.author}`);
      alert('Quote copied to clipboard!');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <button
        onClick={generateQuote}
        style={{
          width: '100%',
          padding: '12px',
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
        Generate Random Quote
      </button>

      {quote && (
        <div
          style={{
            padding: '30px',
            backgroundColor: '#f3f4f6',
            borderRadius: '8px',
            borderLeft: '5px solid #6b21a8',
            marginBottom: '20px',
          }}
        >
          <p style={{ fontSize: '18px', fontStyle: 'italic', margin: '0 0 15px 0', lineHeight: '1.6' }}>
            "{quote.text}"
          </p>
          <p style={{ fontSize: '14px', color: '#666', margin: '0', textAlign: 'right' }}>
            — {quote.author}
          </p>
        </div>
      )}

      {quote && (
        <button
          onClick={copyQuote}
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
          Copy Quote
        </button>
      )}
    </div>
  );
}
