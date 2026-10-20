import Link from 'next/link'
import { getToolIcon } from '@/lib/toolIcons'

interface ToolHeaderProps {
  title: string
  subtitle?: string
  description?: string
  keyword?: string
  /** Do not pass fabricated ratings. Only set if backed by real review data. */
  rating?: number
  /** Do not pass fabricated review counts. Only set if backed by real review data. */
  reviews?: string
  category?: string
  categorySlug?: string
  iconBg?: string
  iconColor?: string
  /** Tool slug — used to auto-pick the correct icon */
  slug?: string
  /** Legacy: explicit icon type override */
  iconType?: string
}

export default function ToolHeader({
  title,
  subtitle = '',
  description,
  rating,
  reviews,
  category = 'PDF Tools',
  categorySlug = 'pdf-tools',
  iconBg = '#fee2e2',
  iconColor = '#ef4444',
  slug = '',
  iconType,
}: ToolHeaderProps) {
  // Use slug-based icon (preferred) or fall back to iconType string as slug
  const resolvedSlug = slug || iconType || categorySlug
  const icon = getToolIcon(resolvedSlug, iconColor, 28)
  const pageUrl = slug ? `https://www.quicktoolify.com/tools/${slug}` : 'https://www.quicktoolify.com'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    url: pageUrl,
    description,
    mainEntity: {
      '@type': 'SoftwareApplication',
      name: title,
      applicationCategory: category,
      operatingSystem: 'Web',
      url: pageUrl,
      publisher: {
        '@type': 'Organization',
        name: 'QuickToolify',
        url: 'https://www.quicktoolify.com',
      },
    },
  }

  return (
    <section className="th-section">
      <nav className="th-breadcrumb">
        <Link href="/">Home</Link>
        <span>›</span>
        <Link href={`/category/${categorySlug}`}>{category}</Link>
        <span>›</span>
        <span className="th-bc-current">{title}</span>
      </nav>

      <div className="th-body">
        <div className="th-left">
          <div className="th-title-row">
            <div className="th-icon" style={{ background: iconBg }}>
              {icon}
            </div>
            <div className="th-title-block">
              <div className="th-title-line">
                <h1 className="th-title">{title}</h1>
                <span className="th-ai-badge">AI Powered</span>
              </div>
              {subtitle ? <p className="th-subtitle">{subtitle}</p> : null}
              {description && <p className="th-desc">{description}</p>}
            </div>
          </div>

          <div className="th-badges">
            <span className="th-badge th-badge-green">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              100% Free
            </span>
            <span className="th-badge th-badge-green">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              No Sign Up
            </span>
            <span className="th-badge th-badge-blue">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Secure &amp; Private
            </span>
            <span className="th-badge th-badge-purple">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              Instant Result
            </span>
          </div>
        </div>

        <div className="th-right">
          {rating !== undefined && (
            <div className="th-rating-box">
              <span className="th-star-icon">★</span>
              <div className="th-rating-info">
                <span className="th-rating-num">{rating}/5</span>
                {reviews && <span className="th-rating-reviews">{reviews}</span>}
              </div>
            </div>
          )}
          <button className="th-fav-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
            Add to Favorites
          </button>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  )
}
