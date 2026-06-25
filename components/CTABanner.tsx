interface CTABannerProps {
  title?: string
  subtitle?: string
  ctaText?: string
  ctaHref?: string
}

export default function CTABanner({
  title = 'Explore 240+ Free AI Tools',
  subtitle = 'Every tool on QuickToolify is 100% free, forever. No account, no hidden charges — just instant results.',
  ctaText = 'Explore All Free Tools',
  ctaHref = '/',
}: CTABannerProps) {
  return (
    <section className="cta-banner-section">
      {/* Stars decoration */}
      <div className="cta-stars" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <span key={i} className={`cta-star cta-star-${i + 1}`}>✦</span>
        ))}
      </div>

      <div className="cta-banner-inner">
        {/* Professional launch/speed illustration */}
        <div className="cta-rocket-wrap" aria-hidden="true">
          <div className="cta-rocket-glow" />
          <svg className="cta-launch-svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
            {/* Shield base */}
            <circle cx="32" cy="32" r="28" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
            {/* Lightning bolt */}
            <path d="M36 14L24 34h10l-6 16 18-22H36l6-14z" fill="white" fillOpacity="0.95"/>
            {/* Glow dot */}
            <circle cx="44" cy="20" r="3" fill="#fbbf24" opacity="0.9"/>
            <circle cx="20" cy="44" r="2" fill="#a78bfa" opacity="0.8"/>
          </svg>
        </div>

        {/* Text */}
        <div className="cta-banner-text">
          <h2 className="cta-banner-title">{title}</h2>
          <p className="cta-banner-sub">{subtitle}</p>
        </div>

        {/* CTA button */}
        <a href={ctaHref} className="cta-banner-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <polyline points="9 12 11 14 15 10" strokeLinecap="round"/>
          </svg>
          {ctaText}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </section>
  )
}
