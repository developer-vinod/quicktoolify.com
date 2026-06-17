import Link from 'next/link'
import { getToolIcon } from '@/lib/toolIcons'

interface Tool {
  name: string
  description: string
  slug: string
  icon?: string
  iconBg?: string
  iconColor?: string
}

interface RelatedToolsProps {
  title: string
  tools: Tool[]
}

const palette = [
  { bg: '#dcfce7', color: '#16a34a' },
  { bg: '#dbeafe', color: '#2563eb' },
  { bg: '#fce7f3', color: '#db2777' },
  { bg: '#fef3c7', color: '#d97706' },
  { bg: '#ede9fe', color: '#7c3aed' },
  { bg: '#ffedd5', color: '#ea580c' },
]

export default function RelatedTools({ title, tools }: RelatedToolsProps) {
  return (
    <section className="related-section">
      <h2 className="related-title">{title}</h2>
      <div className="related-grid">
        {tools.map((tool, i) => {
          const p = palette[i % palette.length]
          const bg = tool.iconBg ?? p.bg
          const color = tool.iconColor ?? p.color
          return (
            <Link key={i} href={`/tools/${tool.slug}`} className="related-card-link">
              <div className="related-card">
                <div className="related-card-head">
                  <div className="related-icon" style={{ background: bg }}>
                    {getToolIcon(tool.slug, color, 20)}
                  </div>
                  <h3 className="related-card-name">{tool.name}</h3>
                </div>
                <p className="related-card-desc">{tool.description}</p>
                <div className="related-card-footer">
                  <span className="related-use-btn">
                    Use Tool
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
