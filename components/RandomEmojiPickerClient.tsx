'use client';

import { useState } from 'react';

const EMOJIS = ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙', '🥲', '😋', '😛', '😜', '🤪', '😌', '😔', '😑', '😐', '😶', '🤫', '🤭', '🤫', '🤫', '😱', '😨', '😰', '😥', '😢', '😭', '😱', '😖', '😣', '😞', '😓', '😩', '😫', '🥱', '😤', '😡', '😠', '🤬', '😈', '👿', '💀', '💩', '🤡', '👹', '👺', '👻', '👽', '👾', '🤖', '😻', '😸', '😹', '😺', '😻', '😼', '😽', '🙀', '😿', '😾', '🚀', '⭐', '🎯', '🎪', '🎨', '🎭', '🎬', '🎸', '🎹', '🎺', '🎷', '🥁', '🎲', '🎳', '🏀', '⚽', '🎾', '🏐', '🏈', '🏉', '🥎', '🎿', '⛷️', '🏂', '🪂', '🏋️', '🤼', '🤸', '⛹️', '🚣', '🏊', '🏄', '🚣', '🧗', '🚴', '🚵', '🪜', '🏌️', '🎣', '🤓', '🧐'];

export default function RandomEmojiPickerClient() {
  const [selectedEmojis, setSelectedEmojis] = useState<string[]>([]);
  const [count, setCount] = useState(10);

  const pickRandomEmojis = () => {
    const picked = Array.from({ length: parseInt(count.toString()) }, () => EMOJIS[Math.floor(Math.random() * EMOJIS.length)]);
    setSelectedEmojis(picked);
  };

  const copyEmojiSet = () => {
    navigator.clipboard.writeText(selectedEmojis.join(''));
    alert('Copied to clipboard!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Number of Emojis:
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
        onClick={pickRandomEmojis}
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
        Pick Random Emojis
      </button>

      {selectedEmojis.length > 0 && (
        <>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '20px',
              padding: '20px',
              backgroundColor: '#f5f5f5',
              borderRadius: '8px',
            }}
          >
            {selectedEmojis.map((emoji, index) => (
              <div
                key={index}
                style={{
                  fontSize: '40px',
                  cursor: 'pointer',
                  padding: '5px',
                  borderRadius: '4px',
                  transition: 'background 0.2s',
                }}
                onClick={() => navigator.clipboard.writeText(emoji)}
                title="Click to copy"
              >
                {emoji}
              </div>
            ))}
          </div>

          <button
            onClick={copyEmojiSet}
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
            Copy All Emojis
          </button>
        </>
      )}
    </div>
  );
}
