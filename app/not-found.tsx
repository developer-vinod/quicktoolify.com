'use client'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { NativeBanner } from '@/components/AdSlots'
import { categories } from '@/lib/categories'

export default function NotFound() {
  const router = useRouter()
  const pathname = usePathname()

  // Auto redirect to home after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/')
    }, 3000) // 3 seconds delay

    // Log 404 to API
    fetch('/api/log-404', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: pathname })
    }).catch(() => {})

    return () => clearTimeout(timer) // Cleanup timer
  }, [router, pathname])

  // Get unique categories
  const seen = new Set<string>()
  const uniqueCats = categories.filter(c => {
    if (seen.has(c.slug)) return false
    seen.add(c.slug)
    return true
  }).slice(0, 6)

  return (
    <>
      <Header />
      <main className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', textAlign: 'center' }}>
        <section style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ fontSize: '6rem', marginBottom: '1rem' }}>🔍</div>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#1e293b' }}>
            404 - Page Not Found
          </h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#64748b' }}>
            Oops! The page you are looking for doesn&apos;t exist or has been moved.
          </p>
          <p style={{ fontSize: '1rem', marginBottom: '2rem', color: '#ef4444', fontWeight: 'bold' }}>
            ⏰ Redirecting to homepage in 3 seconds...
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem' }}>
            <Link 
              href="/" 
              style={{ padding: '0.75rem 2rem', background: '#4f46e5', color: 'white', borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 'bold' }}
            >
              Go to Homepage Now
            </Link>
            <Link 
              href="/category/image-tools" 
              style={{ padding: '0.75rem 2rem', background: '#f1f5f9', color: '#1e293b', borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 'bold' }}
            >
              Explore Tools
            </Link>
          </div>

          {/* ── AD after buttons ── */}
          <NativeBanner label="404-after-buttons" />

          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#1e293b' }}>
              Popular Tool Categories
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              {uniqueCats.map(cat => (
                <Link 
                  key={cat.slug} 
                  href={`/category/${cat.slug}`}
                  style={{ 
                    padding: '1.5rem', 
                    background: cat.bg, 
                    borderRadius: '0.75rem', 
                    textDecoration: 'none',
                    border: `2px solid ${cat.color}20`,
                    display: 'block'
                  }}
                >
                  <h3 style={{ margin: 0, color: cat.color }}>{cat.name}</h3>
                  <p style={{ margin: '0.5rem 0 0 0', color: '#475569' }}>{cat.count} Tools</p>
                </Link>
              ))}
            </div>
          </div>

          {/* ── AD after categories ── */}
          <NativeBanner label="404-after-categories" />

        </section>
      </main>
      <Footer />
    </>
  )
}
