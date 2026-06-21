import React from 'react';

interface ComparisonItem {
  feature: string;
  quicktoolify: boolean;
  paidTools: boolean;
  desktop: boolean;
}

interface CategoryComparisonProps {
  categoryName: string;
  categoryColor: string;
}

export default function CategoryComparison({ categoryName, categoryColor }: CategoryComparisonProps) {
  const comparisons: ComparisonItem[] = [
    { feature: '100% Free', quicktoolify: true, paidTools: false, desktop: false },
    { feature: 'No Sign Up', quicktoolify: true, paidTools: false, desktop: false },
    { feature: 'No Data Stored', quicktoolify: true, paidTools: false, desktop: true },
    { feature: 'Unlimited Usage', quicktoolify: true, paidTools: false, desktop: false },
    { feature: 'Batch Processing', quicktoolify: true, paidTools: true, desktop: false },
    { feature: 'API Access', quicktoolify: false, paidTools: true, desktop: true },
    { feature: 'Priority Support', quicktoolify: false, paidTools: true, desktop: true },
    { feature: 'Works Offline', quicktoolify: false, paidTools: false, desktop: true },
  ];

  return (
    <section className="cat-comparison-section">
      <div className="container">
        <h2 className="cat-comparison-title">
          Why Choose QuickToolify <span style={{ color: categoryColor }}>{categoryName}</span>?
        </h2>
        
        <div className="cat-comparison-table-wrap">
          <table className="cat-comparison-table" role="table" aria-label="Feature comparison table">
            <thead>
              <tr>
                <th>Features</th>
                <th style={{ color: categoryColor }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                  </svg>
                  QuickToolify
                </th>
                <th>Paid Tools</th>
                <th>Desktop Apps</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((comp, i) => (
                <tr key={i}>
                  <td className="cat-comp-feature">{comp.feature}</td>
                  <td className="cat-comp-cell cat-comp-yes">
                    {comp.quicktoolify ? <span className="cat-comp-check">✓</span> : <span className="cat-comp-no">✗</span>}
                  </td>
                  <td className="cat-comp-cell">
                    {comp.paidTools ? <span className="cat-comp-check">✓</span> : <span className="cat-comp-no">✗</span>}
                  </td>
                  <td className="cat-comp-cell">
                    {comp.desktop ? <span className="cat-comp-check">✓</span> : <span className="cat-comp-no">✗</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="cat-comparison-footnote">
          <strong>Bottom Line:</strong> QuickToolify offers the best free {categoryName.toLowerCase()} tools with zero compromises. 
          No subscriptions, no data collection, no nonsense.
        </p>
      </div>
    </section>
  );
}
