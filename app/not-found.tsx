import Link from 'next/link'
import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { categories } from '@/lib/categories'

const SITE = 'https://www.quicktoolify.com'

export const metadata: Metadata = {
  title: '404 - Page Not Found | QuickToolify',
  description: 'Oops! The page you are looking for doesn\'t exist. Explore our 240+ free online tools instead.',
  alternates: { canonical: SITE },
}

export default function NotFound() {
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
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem', color: '#64748b' }}>
            Oops! The page you are looking for doesn&apos;t exist or has been moved.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem' }}>
            <Link 
              href="/" 
              style={{ 
                padding: '0.75rem 2rem', 
                background: '#4f46e5', 
                color: 'white', 
                borderRadius: '0.5rem', 
                textDecoration: 'none', 
                fontWeight: 'bold' 
              }}
            >
              Go to Homepage
            </Link>
            <Link 
              href="/category/image-tools" 
              style={{ 
                padding: '0.75rem 2rem', 
                background: '#f1f5f9', 
                color: '#1e293b', 
                borderRadius: '0.5rem', 
                textDecoration: 'none', 
                fontWeight: 'bold' 
              }}
            >
              Explore Tools
            </Link>
          </div>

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
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <h3 style={{ margin: 0, color: cat.color }}>{cat.name}</h3>
                  <p style={{ margin: '0.5rem 0 0 0', color: '#475569' }}>{cat.count} Tools</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
