import React from 'react';

interface CategoryFeaturesProps {
  categoryColor: string;
}

export default function CategoryFeatures({ categoryColor }: CategoryFeaturesProps) {
  const features = [
    { icon: '⚡', title: 'Lightning Fast', desc: 'Instant results without waiting' },
    { icon: '🔒', title: '100% Private', desc: 'Your files stay on your device' },
    { icon: '🆓', title: 'Forever Free', desc: 'No limits, no subscriptions' },
    { icon: '📱', title: 'Any Device', desc: 'Works on desktop, tablet, mobile' },
  ];

  return (
    <section className="cat-features-section">
      <div className="container">
        <div className="cat-features-grid">
          {features.map((f, i) => (
            <div key={i} className="cat-feature-card" style={{ borderTopColor: categoryColor }}>
              <div className="cat-feature-icon">{f.icon}</div>
              <h3 className="cat-feature-title">{f.title}</h3>
              <p className="cat-feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
