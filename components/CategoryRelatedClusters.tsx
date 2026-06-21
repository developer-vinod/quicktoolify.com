"use client"
import React from 'react'
import Link from 'next/link'
import { getRelatedCategoriesInCluster, formatCategoryName } from '@/lib/categoryClusterConfig'

interface Props {
  categorySlug: string
  categoryName: string
  categoryColor: string
}

export default function CategoryRelatedClusters({
  categorySlug,
  categoryName,
  categoryColor,
}: Props) {
  const relatedCategories = getRelatedCategoriesInCluster(categorySlug)

  if (relatedCategories.length === 0) {
    return null // Don't show if no related categories
  }

  return (
    <section className="cat-related-clusters">
      <div className="container">
        <div className="cat-clusters-header">
          <h2 className="cat-clusters-title">
            Related <span style={{ color: categoryColor }}>Category Workflows</span>
          </h2>
          <p className="cat-clusters-desc">
            These categories complement {categoryName} perfectly—use them together for powerful workflows
          </p>
        </div>

        <div className="cat-clusters-grid">
          {relatedCategories.map((relCat, idx) => (
            <Link
              key={relCat.slug}
              href={`/category/${relCat.slug}`}
              className="cat-cluster-card"
              style={{
                '--cc-color': categoryColor,
                '--cc-index': idx + 1,
              } as React.CSSProperties}
            >
              <div className="cat-cluster-number">{idx + 1}</div>
              <h3 className="cat-cluster-name">{relCat.name}</h3>
              <p className="cat-cluster-hint">
                {getWorkflowHint(categorySlug, relCat.slug)}
              </p>
              <span className="cat-cluster-cta">
                Explore {relCat.name}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Get contextual workflow hint for related category pairs
 */
function getWorkflowHint(fromSlug: string, toSlug: string): string {
  const hints: Record<string, Record<string, string>> = {
    'image-tools': {
      'color-tools': 'Perfect for color grading and palette creation',
      'video-tools': 'Add motion and effects to your images',
    },
    'color-tools': {
      'image-tools': 'Apply colors to images and designs',
      'video-tools': 'Create stunning color-graded videos',
    },
    'video-tools': {
      'image-tools': 'Extract frames and edit thumbnails',
      'color-tools': 'Color grade your video footage',
      'audio-tools': 'Add, edit, and sync audio tracks',
    },
    'pdf-tools': {
      'text-tools': 'Extract and process text from PDFs',
      'excel-tools': 'Convert PDF data to spreadsheets',
      'image-tools': 'Add images to PDF documents',
    },
    'text-tools': {
      'seo-tools': 'Optimize content for search engines',
      'ai-writer-tools': 'Generate high-quality content',
      'pdf-tools': 'Export documents as PDFs',
    },
    'excel-tools': {
      'pdf-tools': 'Convert Excel data to PDF reports',
      'text-tools': 'Process and analyze data',
    },
    'developer-tools': {
      'web-tools': 'Test and validate web infrastructure',
      'seo-tools': 'Optimize technical SEO performance',
    },
    'audio-tools': {
      'video-tools': 'Extract or add audio to videos',
    },
  }

  return (
    hints[fromSlug]?.[toSlug] ||
    'Complementary tools for enhanced workflows'
  )
}
