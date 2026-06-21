import React from 'react';

interface Step {
  number: number;
  title: string;
  description: string;
  icon: string;
}

interface CategoryGuideProps {
  categoryName: string;
  steps: Step[];
  categoryColor: string;
}

export default function CategoryGuide({ categoryName, steps, categoryColor }: CategoryGuideProps) {
  return (
    <section className="cat-guide-section">
      <div className="container">
        <h2 className="cat-guide-title">
          How to Use QuickToolify {categoryName}
        </h2>
        <p className="cat-guide-subtitle">
          Get professional results in just a few simple steps. No experience needed.
        </p>

        <div className="cat-guide-timeline">
          {steps.map((step, i) => (
            <div key={i} className="cat-guide-step">
              <div className="cat-step-number" style={{ backgroundColor: categoryColor }}>
                {step.number}
              </div>
              <div className="cat-step-content">
                <h3 className="cat-step-title">{step.title}</h3>
                <p className="cat-step-desc">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="cat-step-connector" style={{ backgroundColor: categoryColor }} />
              )}
            </div>
          ))}
        </div>

        <div className="cat-guide-tips">
          <h3 className="cat-guide-tips-title">💡 Pro Tips</h3>
          <ul className="cat-guide-tips-list">
            <li>Experiment with different settings for better results</li>
            <li>Use batch processing for multiple files</li>
            <li>Check supported file formats before uploading</li>
            <li>Bookmark this tool for quick access later</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
