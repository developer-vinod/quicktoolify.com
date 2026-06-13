'use client'
import { useEffect, useState, useRef } from 'react'

interface MotivationalPopupProps {
  toolName?: string
}

const GROQ_API_KEY = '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'

const FALLBACK_MESSAGES = [
  "🌟 Your hard work today is building the success of tomorrow. Every task you complete is a step closer to your dreams. Keep going — the world needs what you're creating!",
  "🚀 You didn't give up today, and that alone sets you apart from the rest. Champions aren't born — they're built through small daily wins like this one. You're on your way!",
  "💫 The fact that you're here, getting things done, proves you're someone who takes action. Most people talk. You execute. That's your superpower — never stop using it!",
  "🔥 Every professional you admire started exactly where you are right now. The difference? They kept showing up. You're showing up too. Your breakthrough is closer than you think!",
  "⚡ Success isn't about perfect days — it's about making progress on the hard ones. Today you made progress. That's everything. Celebrate it and keep building!",
  "🎯 You are exactly where you need to be on your journey. Every file converted, every task done is proof that you're moving forward. The future version of you is so proud of you!",
  "💎 Greatness doesn't happen overnight — it's built one productive moment at a time. You just had one of those moments. String enough of them together and nothing can stop you!",
  "🌈 The tools you use today, the skills you sharpen, the work you do — it all adds up to something incredible. You're not just completing a task. You're building your legacy!",
]

export default function MotivationalPopup({ toolName = 'QuickToolify' }: MotivationalPopupProps) {
  const [visible, setVisible] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [closing, setClosing] = useState(false)
  const fetchedRef = useRef(false)

  useEffect(() => {
    if (fetchedRef.current) return
    fetchedRef.current = true

    // Show popup after 1.5s delay (give page time to render)
    const showTimer = setTimeout(async () => {
      setVisible(true)
      await fetchMessage()
    }, 1500)

    return () => clearTimeout(showTimer)
  }, [])

  const fetchMessage = async () => {
    try {
      const prompts = [
        `Generate a single powerful, warm, and emotionally motivating message (2-3 sentences) for a user who just successfully used ${toolName}. The message should: feel personal and genuine, celebrate their productivity, inspire them to keep achieving great things, and subtly encourage them to keep using QuickToolify for their daily tasks. Make it feel like a wise friend is speaking to them. Do NOT include any quotes, labels, or prefixes. Just the message itself. Make it fresh, energetic and different every time.`,
        `Write an uplifting, heartfelt motivational message (2-3 sentences) to someone who just completed a task using ${toolName}. Be warm, encouraging, and personal. Inspire them about their future. Mention hard work paying off. End with something that makes them feel excited about their day. No quotes. No labels. Just pure motivation. Be creative and unique.`,
        `Create an inspiring, feel-good message (2-3 sentences) for a user who completed work with ${toolName}. Make it sound like a close mentor who believes in them deeply. Reference their effort, their potential, and the bright future ahead. Keep it conversational, not corporate. Fresh and different every time. No formatting or labels needed.`,
      ]
      const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)]

      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama3-8b-8192',
          messages: [
            {
              role: 'system',
              content: 'You are a warm, inspiring life coach who writes short, powerful motivational messages. Your messages feel genuine, personal, and emotionally resonant. Always vary your style — sometimes poetic, sometimes direct, sometimes story-like. Never repeat the same phrasing.',
            },
            { role: 'user', content: randomPrompt },
          ],
          max_tokens: 120,
          temperature: 1.1,
        }),
      })

      if (!res.ok) throw new Error('API error')
      const data = await res.json()
      const text = data.choices?.[0]?.message?.content?.trim()
      if (text && text.length > 20) {
        setMessage(text)
      } else {
        throw new Error('Empty response')
      }
    } catch {
      // Use random fallback
      const fallback = FALLBACK_MESSAGES[Math.floor(Math.random() * FALLBACK_MESSAGES.length)]
      setMessage(fallback)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setClosing(true)
    setTimeout(() => setVisible(false), 350)
  }

  if (!visible) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className={`motiv-backdrop ${closing ? 'motiv-backdrop-out' : 'motiv-backdrop-in'}`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Popup */}
      <div
        className={`motiv-popup ${closing ? 'motiv-popup-out' : 'motiv-popup-in'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Motivational message"
      >
        {/* Top glow bar */}
        <div className="motiv-glow-bar" />

        {/* Close button */}
        <button className="motiv-close" onClick={handleClose} aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* Stars decoration */}
        <div className="motiv-stars" aria-hidden="true">
          {['✦','◆','✦','◆','✦'].map((s, i) => (
            <span key={i} className={`motiv-star motiv-star-${i + 1}`}>{s}</span>
          ))}
        </div>

        {/* Icon */}
        <div className="motiv-icon-wrap">
          <div className="motiv-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" fill="url(#starGrad)" stroke="none"/>
              <defs>
                <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b"/>
                  <stop offset="100%" stopColor="#ef4444"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h3 className="motiv-heading">A Message Just for You ✨</h3>
        <p className="motiv-sub">From your friends at QuickToolify</p>

        {/* Message */}
        <div className="motiv-message-box">
          {loading ? (
            <div className="motiv-loading">
              <div className="motiv-dot-1" />
              <div className="motiv-dot-2" />
              <div className="motiv-dot-3" />
            </div>
          ) : (
            <p className="motiv-message">{message}</p>
          )}
        </div>

        {/* Footer */}
        <div className="motiv-footer">
          <div className="motiv-rating">
            {'★★★★★'.split('').map((s, i) => (
              <span key={i} className="motiv-star-gold">{s}</span>
            ))}
          </div>
          <button className="motiv-cta" onClick={handleClose}>
            Keep Going! →
          </button>
        </div>

        {/* Brand */}
        <p className="motiv-brand">— QuickToolify Team 💜</p>
      </div>
    </>
  )
}
