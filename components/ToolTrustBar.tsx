/**
 * ToolTrustBar — Global trust strip shown on every tool page.
 * Communicates: 100% Free Forever · AI-Powered · Instant Delete ·
 * No Account · Worldwide · Safe & Secure · Advanced Security
 *
 * Injected once in ToolLayout — no need to add it per tool.
 */
export default function ToolTrustBar() {
  const items = [
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <polyline points="9 12 11 14 15 10" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round"/>
        </svg>
      ),
      bg: '#dcfce7',
      label: '100% Free Forever',
      sub: 'No hidden charges, ever',
    },
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.2">
          <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z"/>
          <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/>
          <circle cx="12" cy="17" r="0.5" fill="#7c3aed" stroke="#7c3aed"/>
        </svg>
      ),
      bg: '#ede9fe',
      label: 'AI-Powered Results',
      sub: 'Smart & accurate output',
    },
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.2">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
          <path d="M10 11v6M14 11v6"/>
        </svg>
      ),
      bg: '#fee2e2',
      label: 'Instant File Delete',
      sub: 'Auto-deleted after download',
    },
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2">
          <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
          <line x1="18" y1="8" x2="23" y2="13"/>
          <line x1="23" y1="8" x2="18" y2="13"/>
        </svg>
      ),
      bg: '#dbeafe',
      label: 'No Account Needed',
      sub: 'Just open & use instantly',
    },
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0891b2" strokeWidth="2.2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
        </svg>
      ),
      bg: '#cffafe',
      label: 'Used Worldwide',
      sub: '1M+ users globally',
    },
    {
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2.2">
          <rect x="3" y="11" width="18" height="11" rx="2"/>
          <path d="M7 11V7a5 5 0 0110 0v4"/>
        </svg>
      ),
      bg: '#fef3c7',
      label: 'Safe & Secure',
      sub: '256-bit SSL encryption',
    },
  ]

  return (
    <div className="ttb-wrap">
      {items.map((item, i) => (
        <div key={i} className="ttb-item">
          <div className="ttb-ico" style={{ background: item.bg }}>
            {item.icon}
          </div>
          <div className="ttb-text">
            <span className="ttb-label">{item.label}</span>
            <span className="ttb-sub">{item.sub}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
