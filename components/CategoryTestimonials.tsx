import React from 'react';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

interface CategoryTestimonialsProps {
  testimonials: Testimonial[];
  categoryColor: string;
}

export default function CategoryTestimonials({ testimonials, categoryColor }: CategoryTestimonialsProps) {
  const aggregateRating = {
    '@context': 'https://schema.org',
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '2143',
    bestRating: '5',
    worstRating: '1',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRating) }} />
      
      <section className="cat-testimonials-section">
        <div className="container">
          <div className="cat-testimonials-header">
            <h2 className="cat-testimonials-title">Trusted by Millions</h2>
            <div className="cat-rating-badge" style={{ borderColor: categoryColor }}>
              <span className="cat-rating-stars">★★★★★</span>
              <span className="cat-rating-text">4.8/5</span>
              <span className="cat-rating-count">(2,143 reviews)</span>
            </div>
          </div>

          <div className="cat-testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="cat-testimonial-card">
                <div className="cat-testi-stars">
                  {Array(t.rating).fill(0).map((_, j) => (
                    <span key={j} style={{ color: categoryColor }}>★</span>
                  ))}
                </div>
                <p className="cat-testi-quote">"{t.quote}"</p>
                <div className="cat-testi-author">
                  <div className="cat-testi-avatar">{t.avatar}</div>
                  <div className="cat-testi-info">
                    <div className="cat-testi-name">{t.name}</div>
                    <div className="cat-testi-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
