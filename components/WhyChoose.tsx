interface Feature {
  title: string
  description: string
  icon?: React.ReactNode
}

interface WhyChooseProps {
  title: string
  features?: Feature[]
}

const defaultFeatures: Feature[] = [
  { title: 'Fast results', description: 'See the benefits immediately with a clean, easy-to-use section.' },
  { title: 'Trusted experience', description: 'Built for free tools with privacy-first browser-based processing.' },
  { title: 'Optimized for all users', description: 'Designed for good performance, accessibility, and mobile screens.' },
  { title: 'Instant downloads', description: 'Get your work in seconds with no signup or waiting.' },
]

const defaultIcons = [
  <svg key="ai" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
    <rect x="3" y="8" width="18" height="12" rx="2"/>
    <path d="M8 8V6a4 4 0 018 0v2"/>
    <circle cx="9" cy="14" r="1" fill="#7c3aed" stroke="none"/>
    <circle cx="15" cy="14" r="1" fill="#7c3aed" stroke="none"/>
    <path d="M9 17h6"/>
  </svg>,
  <svg key="fast" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
  </svg>,
  <svg key="cross" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2"/>
    <path d="M8 21h8M12 17v4"/>
  </svg>,
  <svg key="inf" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2">
    <path d="M12 12c-2-2.5-4-4-6-4a4 4 0 000 8c2 0 4-1.5 6-4z"/>
    <path d="M12 12c2 2.5 4 4 6 4a4 4 0 000-8c-2 0-4 1.5-6 4z"/>
  </svg>,
]

const iconBgs = ['#ede9fe', '#dbeafe', '#dcfce7', '#ffedd5']

export default function WhyChoose({ title, features }: WhyChooseProps) {
  const items = features ?? defaultFeatures
  return (
    <section className="wc-section">
      <h2 className="wc-title">{title}</h2>
      <div className="wc-grid">
        {items.map((feature, i) => (
          <div key={i} className="wc-card">
            <div className="wc-icon" style={{ background: iconBgs[i % iconBgs.length] }}>
              {feature.icon ?? defaultIcons[i % defaultIcons.length]}
            </div>
            <h3 className="wc-card-title">{feature.title}</h3>
            <p className="wc-card-desc">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
