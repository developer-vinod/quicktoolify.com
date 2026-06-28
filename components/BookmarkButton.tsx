'use client'

import { useState, useEffect } from 'react'

export default function BookmarkButton({ title, url }: { title: string; url: string }) {
  const [isBookmarked, setIsBookmarked] = useState(false)

  useEffect(() => {
    // Check localStorage for bookmarks
    const bookmarks = JSON.parse(localStorage.getItem('quicktoolify_bookmarks') || '[]')
    setIsBookmarked(bookmarks.some((b: any) => b.url === url))
  }, [url])

  const toggleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem('quicktoolify_bookmarks') || '[]')
    
    if (isBookmarked) {
      // Remove from bookmarks
      const updated = bookmarks.filter((b: any) => b.url !== url)
      localStorage.setItem('quicktoolify_bookmarks', JSON.stringify(updated))
      setIsBookmarked(false)
    } else {
      // Add to bookmarks
      const updated = [...bookmarks, { title, url, date: new Date().toISOString() }]
      localStorage.setItem('quicktoolify_bookmarks', JSON.stringify(updated))
      setIsBookmarked(true)
    }
  }

  return (
    <button
      onClick={toggleBookmark}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.5rem 1rem',
        border: 'none',
        borderRadius: '0.5rem',
        background: isBookmarked ? '#fee2e2' : '#f1f5f9',
        color: isBookmarked ? '#dc2626' : '#475569',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'all 0.2s'
      }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)' }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
    >
      <span style={{ fontSize: '1.25rem' }}>{isBookmarked ? '❤️' : '🤍'}</span>
      {isBookmarked ? 'Bookmarked' : 'Bookmark'}
    </button>
  )
}
