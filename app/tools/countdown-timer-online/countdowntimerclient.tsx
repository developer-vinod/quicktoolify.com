'use client'

import { useState, useEffect, useRef } from 'react'

export default function CountdownTimerClient() {
  const [hours, setHours] = useState('0')
  const [minutes, setMinutes] = useState('5')
  const [seconds, setSeconds] = useState('0')
  const [totalSeconds, setTotalSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    let interval: any
    if (isRunning && !isPaused && totalSeconds > 0) {
      interval = setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 1) {
            setIsRunning(false)
            // Play alarm sound
            if (audioRef.current) {
              audioRef.current.play().catch(() => {})
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning, isPaused, totalSeconds])

  const startTimer = () => {
    const total = parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds)
    if (total > 0) {
      setTotalSeconds(total)
      setIsRunning(true)
      setIsPaused(false)
    }
  }

  const pauseTimer = () => {
    setIsPaused(!isPaused)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setIsPaused(false)
    setTotalSeconds(0)
  }

  const displayHours = Math.floor(totalSeconds / 3600)
  const displayMinutes = Math.floor((totalSeconds % 3600) / 60)
  const displaySecs = totalSeconds % 60

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px', textAlign: 'center' }}>
      <audio ref={audioRef} src="data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA==" />

      <div
        style={{
          fontSize: '72px',
          fontWeight: 'bold',
          fontFamily: 'monospace',
          backgroundColor: '#f3f4f6',
          padding: '30px',
          borderRadius: '8px',
          marginBottom: '30px',
          color: totalSeconds <= 10 && totalSeconds > 0 ? '#dc2626' : '#1f2937',
        }}
      >
        {String(displayHours).padStart(2, '0')}:{String(displayMinutes).padStart(2, '0')}:
        {String(displaySecs).padStart(2, '0')}
      </div>

      {!isRunning ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '10px',
            marginBottom: '20px',
          }}
        >
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Hours</label>
            <input
              type="number"
              min="0"
              max="23"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                fontSize: '16px',
                textAlign: 'center',
                borderRadius: '4px',
                border: '1px solid #d1d5db',
              }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Minutes</label>
            <input
              type="number"
              min="0"
              max="59"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                fontSize: '16px',
                textAlign: 'center',
                borderRadius: '4px',
                border: '1px solid #d1d5db',
              }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Seconds</label>
            <input
              type="number"
              min="0"
              max="59"
              value={seconds}
              onChange={(e) => setSeconds(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                fontSize: '16px',
                textAlign: 'center',
                borderRadius: '4px',
                border: '1px solid #d1d5db',
              }}
            />
          </div>
        </div>
      ) : null}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
        <button
          onClick={startTimer}
          disabled={isRunning}
          style={{
            padding: '12px',
            backgroundColor: isRunning ? '#ccc' : '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: isRunning ? 'not-allowed' : 'pointer',
          }}
        >
          Start
        </button>
        <button
          onClick={pauseTimer}
          disabled={!isRunning}
          style={{
            padding: '12px',
            backgroundColor: !isRunning ? '#ccc' : '#f59e0b',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: !isRunning ? 'not-allowed' : 'pointer',
          }}
        >
          {isPaused ? 'Resume' : 'Pause'}
        </button>
        <button
          onClick={resetTimer}
          style={{
            padding: '12px',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ marginTop: '30px', backgroundColor: '#f0fdf4', padding: '15px', borderRadius: '4px' }}>
        <h4>Popular Uses:</h4>
        <ul style={{ listStylePosition: 'inside' }}>
          <li>⏱️ Pomodoro Study Time</li>
          <li>🏃 Workout & Exercise Timing</li>
          <li>👨‍🍳 Cooking & Recipe Timers</li>
          <li>📞 Meeting Duration Tracking</li>
          <li>🎮 Gaming Rounds</li>
        </ul>
      </div>
    </div>
  )
}
