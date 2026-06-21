'use client';

import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

interface CategoryFAQProps {
  categoryName: string;
  faqs: FAQItem[];
  categoryColor: string;
}

export default function CategoryFAQ({ categoryName, faqs, categoryColor }: CategoryFAQProps) {
  const [expanded, setExpanded] = useState<number | null>(0);

  // Schema markup for FAQPage
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      
      <section className="cat-faq-section">
        <div className="container">
          <h2 className="cat-faq-title">
            Frequently Asked Questions About {categoryName}
          </h2>

          <div className="cat-faq-list" role="list">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`cat-faq-item ${expanded === i ? 'cat-faq-expanded' : ''}`}
                role="listitem"
              >
                <button
                  className="cat-faq-question"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  style={{ borderLeftColor: categoryColor }}
                  aria-expanded={expanded === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="cat-faq-text">{faq.question}</span>
                  <svg
                    className="cat-faq-icon"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>

                {expanded === i && (
                  <div id={`faq-answer-${i}`} className="cat-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
