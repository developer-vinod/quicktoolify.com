"use client"
import React, { useState } from 'react'

export default function CoinFlipClient() {
  const [flips, setFlips] = useState<('heads' | 'tails')[]>([])
  const [isFlipping, setIsFlipping] = useState(false)
  const [result, setResult] = useState<'heads' | 'tails' | null>(null)

  function flip() {
    setIsFlipping(true)
    setResult(null)

    setTimeout(() => {
      const outcome: 'heads' | 'tails' = Math.random() < 0.5 ? 'heads' : 'tails'
      setResult(outcome)
      setFlips((prev) => [...prev, outcome])
      setIsFlipping(false)
    }, 500)
  }

  function reset() {
    setFlips([])
    setResult(null)
  }

  const heads = flips.filter(f => f === 'heads').length
  const tails = flips.filter(f => f === 'tails').length

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Coin Flip</h2>
      <p className="uploader-sub">Flip a coin to make quick random decisions.</p>

      <div style={{ textAlign: 'center', marginBottom: 30 }}>
        <div
          style={{
            fontSize: 120,
            margin: '20px 0',
            animation: isFlipping ? 'spin 0.5s linear' : 'none',
          }}
        >
          {result === 'heads' ? '🪙' : result === 'tails' ? '🪙' : '❓'}
        </div>

        {result && (
          <h3 style={{ fontSize: '32px', fontWeight: 'bold', margin: '20px 0', color: result === 'heads' ? '#3b82f6' : '#f59e0b' }}>
            {result.toUpperCase()}!
          </h3>
        )}

        <button
          className="btn"
          onClick={flip}
          disabled={isFlipping}
          style={{ padding: '12px 32px', fontSize: '16px', marginRight: 12, marginBottom: 12 }}
        >
          {isFlipping ? 'Flipping...' : 'Flip Coin'}
        </button>

        {flips.length > 0 && (
          <button
            className="btn"
            onClick={reset}
            style={{ padding: '12px 32px', fontSize: '16px', background: '#ef4444' }}
          >
            Reset
          </button>
        )}
      </div>

      {flips.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <h3 style={{ marginBottom: 12 }}>Flip Statistics</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div style={{ padding: 16, background: '#dbeafe', borderRadius: 8, textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: '12px', color: '#333', marginBottom: 8 }}>Heads</p>
              <h2 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#0284c7' }}>{heads}</h2>
              <p style={{ margin: '4px 0 0 0', fontSize: '11px', color: '#666' }}>
                {flips.length > 0 ? ((heads / flips.length) * 100).toFixed(1) : 0}%
              </p>
            </div>

            <div style={{ padding: 16, background: '#fef3c7', borderRadius: 8, textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: '12px', color: '#333', marginBottom: 8 }}>Tails</p>
              <h2 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color: '#f59e0b' }}>{tails}</h2>
              <p style={{ margin: '4px 0 0 0', fontSize: '11px', color: '#666' }}>
                {flips.length > 0 ? ((tails / flips.length) * 100).toFixed(1) : 0}%
              </p>
            </div>
          </div>

          <div style={{ padding: 12, background: '#f0f0f0', borderRadius: 8, marginBottom: 16 }}>
            <p style={{ margin: 0, fontSize: '12px', fontWeight: 'bold' }}>Flip History:</p>
            <div style={{ marginTop: 8, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {flips.map((f, i) => (
                <span
                  key={i}
                  style={{
                    padding: '4px 8px',
                    background: f === 'heads' ? '#e0f2fe' : '#fef3c7',
                    borderRadius: 4,
                    fontSize: '11px',
                    fontWeight: 'bold',
                    color: f === 'heads' ? '#0284c7' : '#f59e0b',
                  }}
                >
                  {f === 'heads' ? 'H' : 'T'}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotateY(0deg);
          }
          50% {
            transform: rotateY(1800deg);
          }
          100% {
            transform: rotateY(1800deg);
          }
        }
      `}</style>

      <div style={{ padding: 12, background: '#e8f4f8', borderRadius: 8, fontSize: '12px', color: '#333' }}>
        <p>✓ Truly random 50/50 coin flip</p>
        <p>✓ Track flip statistics and history</p>
        <p>✓ Make decisions instantly</p>
      </div>
    </section>
  )
}
