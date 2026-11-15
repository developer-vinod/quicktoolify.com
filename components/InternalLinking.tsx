'use client';

import Link from 'next/link';

interface RelatedTool {
  name: string;
  slug: string;
  description: string;
  category?: string;
}

interface SimpleTool {
  slug: string;
  name: string;
  desc?: string;
  isLive?: boolean;
}

/**
 * Smart internal linking based on tool relationships
 * Creates strategic cross-linking to improve SEO and user experience
 */
export const TOOL_RELATIONSHIPS: Record<string, RelatedTool[]> = {
  'image-background-remover': [
    { name: 'Image Resizer', slug: 'image-resizer', description: 'Resize images to exact dimensions after removing background' },
    { name: 'Image Compressor', slug: 'image-compressor', description: 'Compress your edited images for web' },
    { name: 'PNG to JPG Converter', slug: 'png-to-jpg', description: 'Convert transparent PNG to JPG for email/web' },
    { name: 'Image Cropper', slug: 'image-cropper', description: 'Crop and adjust before background removal' },
  ],
  'pdf-to-word-converter': [
    { name: 'PDF Compressor', slug: 'pdf-compressor', description: 'Reduce PDF file size before conversion' },
    { name: 'PDF to JPG Converter', slug: 'pdf-to-jpg', description: 'Convert PDF pages to images' },
    { name: 'Merge PDF', slug: 'merge-pdf', description: 'Combine multiple PDFs before conversion' },
    { name: 'Split PDF', slug: 'split-pdf', description: 'Extract specific pages from PDF' },
  ],
  'text-counter': [
    { name: 'Word Counter', slug: 'word-counter', description: 'Count words in your text' },
    { name: 'Character Counter', slug: 'character-counter', description: 'Count characters with/without spaces' },
    { name: 'Remove Duplicate Lines', slug: 'remove-duplicate-lines', description: 'Clean up duplicate text entries' },
    { name: 'Remove Extra Spaces', slug: 'remove-extra-spaces', description: 'Format text by removing extra spaces' },
  ],
};

interface ContentSectionProps {
  toolSlug: string;
  category: string;
  position: 'before' | 'after' | 'inline';
}

/**
 * Component: Internal Linking Section
 * Shows related tools strategically placed throughout the page
 */
export function InternalLinkingSection({ toolSlug, category, position }: ContentSectionProps) {
  const relatedTools = TOOL_RELATIONSHIPS[toolSlug] || [];
  
  if (!relatedTools.length) {
    return null;
  }

  return (
    <div className="internal-links-section" data-position={position}>
      <div className="links-container">
        <h3 className="links-title">Next Steps: Related Tools</h3>
        
        <div className="links-grid">
          {relatedTools.map((tool, idx) => (
            <LinkCard 
              key={tool.slug} 
              tool={tool} 
              position={idx + 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface LinkCardProps {
  tool: RelatedTool;
  position: number;
}

/**
 * Individual link card with optimized anchor text for SEO
 */
function LinkCard({ tool, position }: LinkCardProps) {
  const getAnchorText = (name: string) => {
    // Use descriptive anchor text instead of just "click here"
    const actionWords = [
      `Free ${name} tool online`,
      `Best ${name} software`,
      `${name} - next step`,
      `Try our ${name}`,
    ];
    return actionWords[position % actionWords.length];
  };

  return (
    <Link href={`/tools/${tool.slug}`} className="internal-link-card">
      <div className="link-icon">
        <span className="position-badge">{position}</span>
      </div>
      <div className="link-content">
        <h4>
          {/* Optimized anchor text for SEO */}
          {getAnchorText(tool.name)}
        </h4>
        <p className="link-description">{tool.description}</p>
        <span className="link-arrow">→ Use Tool</span>
      </div>
    </Link>
  );
}

/**
 * Breadcrumb component with internal links
 */
export function BreadcrumbNavigation({ 
  category,
  categoryName,
  toolName, 
  toolSlug 
}: { 
  category: string;
  categoryName?: string;
  toolName: string; 
  toolSlug: string;
}) {
  return (
    <nav className="breadcrumb-nav" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href={`/category/${category}`}>
            {categoryName || category}
          </Link>
        </li>
        <li aria-current="page">{toolName}</li>
      </ol>
    </nav>
  );
}

/**
 * Category related tools component
 * Shows other tools in the same category with internal links.
 * Pass relatedTools as a prop (computed server-side) to avoid bundling categories.ts.
 */
export function CategoryRelatedTools({ 
  categoryName,
  relatedTools,
}: { 
  categoryName?: string;
  relatedTools?: SimpleTool[];
}) {
  if (!relatedTools || relatedTools.length === 0) return null;

  return (
    <div className="category-related-section">
      <h3>More Free {categoryName || 'Tools'}</h3>
      <div className="tools-grid">
        {relatedTools.map(tool => (
          <Link 
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="tool-link-card"
          >
            <h4>{tool.name}</h4>
            {tool.desc && <p>{tool.desc}</p>}
            <span className="link-arrow">Explore →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * Helper function to get friendly category name — now a simple pass-through.
 * @deprecated Pass categoryName directly as a prop instead.
 */
export function getCategoryName(slug: string): string {
  return slug;
}

// Styles (add to globals.css)
export const styles = `
.internal-links-section {
  margin: 3rem 0;
  padding: 2rem;
  background: linear-gradient(135deg, #f0f4ff 0%, #f8f9ff 100%);
  border-radius: 12px;
  border: 2px solid #e0e7ff;
}

.links-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: #1f2937;
}

.links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.internal-link-card {
  display: flex;
  gap: 1rem;
  padding: 1.25rem;
  background: white;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
  text-decoration: none;
  color: inherit;
}

.internal-link-card:hover {
  border-color: #7c3aed;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.15);
  transform: translateY(-2px);
}

.link-icon {
  position: relative;
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.position-badge {
  color: white;
  font-weight: 700;
  font-size: 1.25rem;
}

.link-content h4 {
  font-size: 0.95rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
  color: #1f2937;
}

.link-description {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0 0 0.75rem 0;
  line-height: 1.4;
}

.link-arrow {
  font-size: 0.875rem;
  color: #7c3aed;
  font-weight: 600;
  display: inline-block;
}

/* Breadcrumb Styles */
.breadcrumb-nav {
  margin-bottom: 1.5rem;
}

.breadcrumb-list {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  padding: 0;
  margin: 0;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.breadcrumb-list li {
  display: flex;
  align-items: center;
}

.breadcrumb-list a {
  color: #7c3aed;
  text-decoration: none;
  transition: color 0.3s;
}

.breadcrumb-list a:hover {
  color: #6d28d9;
  text-decoration: underline;
}

.breadcrumb-list li:not(:last-child)::after {
  content: '›';
  margin-left: 0.5rem;
  color: #d1d5db;
}

/* Category Related Section */
.category-related-section {
  margin: 2.5rem 0;
  padding: 2rem;
  background: #fafbfc;
  border-radius: 12px;
}

.category-related-section h3 {
  margin-bottom: 1.5rem;
  color: #1f2937;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}

.tool-link-card {
  padding: 1.25rem;
  background: white;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s;
}

.tool-link-card:hover {
  border-color: #7c3aed;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.tool-link-card h4 {
  font-size: 1rem;
  margin: 0 0 0.5rem 0;
  font-weight: 600;
}

.tool-link-card p {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0 0 0.75rem 0;
  line-height: 1.4;
}

.tool-link-card .link-arrow {
  color: #7c3aed;
}

/* Mobile responsive */
@media (max-width: 640px) {
  .internal-links-section {
    padding: 1.5rem;
  }

  .links-grid {
    grid-template-columns: 1fr;
  }

  .breadcrumb-list {
    font-size: 0.8rem;
  }
}
`;
