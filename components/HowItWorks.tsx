interface Step {
  number: string
  title: string
  description: string
}

interface HowItWorksProps {
  title?: string
  subtitle?: string
  steps: Step[]
}

// Icon per step index
function StepIcon({ index }: { index: number }) {
  if (index === 0) return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
      <polyline points="17 8 12 3 7 8"/>
      <line x1="12" y1="3" x2="12" y2="15"/>
    </svg>
  )
  if (index === 1) return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
    </svg>
  )
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  )
}

export default function HowItWorks({
  title = 'How It Works',
  subtitle = '3 simple steps',
  steps,
}: HowItWorksProps) {
  return (
    <section className="hiw-section-tool">
      <div className="hiw-head">
        <h2 className="hiw-heading">{title}</h2>
        <span className="hiw-badge">{subtitle}</span>
      </div>

      <div className="hiw-row">
        {steps.map((step, i) => (
          <div key={i} className="hiw-step-outer">
            {/* Step card */}
            <div className="hiw-step-card">
              <div className="hiw-step-num">{step.number}</div>
              <div className="hiw-step-icon-wrap">
                <StepIcon index={i} />
              </div>
              <h3 className="hiw-step-title">{step.title}</h3>
              <p className="hiw-step-desc">{step.description}</p>
            </div>

            {/* Arrow between steps */}
            {i < steps.length - 1 && (
              <div className="hiw-connector">
                <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
                  <path d="M0 8 Q10 8 20 8 Q30 8 38 8" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="4 3"/>
                  <path d="M34 4l6 4-6 4" stroke="#c4b5fd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
