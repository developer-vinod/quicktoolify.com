// Category clustering configuration for intelligent internal linking
// This defines which categories are related and should be cross-linked

export interface CategoryCluster {
  name: string
  description: string
  categories: string[] // category slugs
  linkColor: string
  keywords: string[]
}

export const CATEGORY_CLUSTERS: CategoryCluster[] = [
  {
    name: 'Visual & Creative Design',
    description: 'Design and visual content creation tools',
    categories: ['image-tools', 'color-tools', 'video-tools'],
    linkColor: '#f59e0b',
    keywords: ['design', 'creative', 'visual', 'graphics', 'editing'],
  },
  {
    name: 'Data & Content Processing',
    description: 'Transform and manage data across formats',
    categories: ['pdf-tools', 'text-tools', 'excel-tools', 'file-tools'],
    linkColor: '#10b981',
    keywords: ['data', 'content', 'processing', 'conversion', 'extraction'],
  },
  {
    name: 'Web & Technical Development',
    description: 'Build, optimize, and deploy web solutions',
    categories: ['developer-tools', 'web-tools', 'seo-tools'],
    linkColor: '#3b82f6',
    keywords: ['web', 'development', 'technical', 'code', 'SEO'],
  },
  {
    name: 'Audio & Media Production',
    description: 'Create, edit, and transform multimedia content',
    categories: ['audio-tools', 'video-tools'],
    linkColor: '#ec4899',
    keywords: ['audio', 'media', 'music', 'production', 'multimedia'],
  },
  {
    name: 'Content & Writing',
    description: 'Generate, analyze, and optimize written content',
    categories: ['ai-writer-tools', 'text-tools', 'seo-tools'],
    linkColor: '#8b5cf6',
    keywords: ['content', 'writing', 'AI', 'generation', 'SEO'],
  },
  {
    name: 'Utilities & Random Tools',
    description: 'Helper tools for everyday tasks',
    categories: ['random-tools', 'date-time-tools'],
    linkColor: '#6b7280',
    keywords: ['utility', 'helper', 'random', 'generator'],
  },
]

/**
 * Get the cluster containing a specific category
 */
export function getClusterForCategory(categorySlug: string): CategoryCluster | null {
  return (
    CATEGORY_CLUSTERS.find((cluster) =>
      cluster.categories.some((cat) => cat.toLowerCase() === categorySlug.toLowerCase())
    ) || null
  )
}

/**
 * Get related categories in the same cluster (excluding the provided category)
 */
export function getRelatedCategoriesInCluster(
  categorySlug: string
): Array<{ slug: string; name: string }> {
  const cluster = getClusterForCategory(categorySlug)
  if (!cluster) return []

  return cluster.categories
    .filter((cat) => cat.toLowerCase() !== categorySlug.toLowerCase())
    .map((slug) => ({
      slug,
      name: formatCategoryName(slug),
    }))
}

/**
 * Get all clusters except the one containing the provided category
 */
export function getOtherClusters(categorySlug: string): CategoryCluster[] {
  const currentCluster = getClusterForCategory(categorySlug)
  if (!currentCluster) return CATEGORY_CLUSTERS

  return CATEGORY_CLUSTERS.filter((cluster) => cluster.name !== currentCluster.name)
}

/**
 * Format category slug to display name
 */
export function formatCategoryName(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/**
 * Get workflow suggestions for a category (recommended reading order)
 */
export function getWorkflowSuggestions(categorySlug: string): {
  before: Array<{ slug: string; action: string }>
  after: Array<{ slug: string; action: string }>
} {
  const workflows: Record<
    string,
    {
      before: Array<{ slug: string; action: string }>
      after: Array<{ slug: string; action: string }>
    }
  > = {
    'image-tools': {
      before: [
        { slug: 'ai-art-generator', action: 'Generate images with AI' },
      ],
      after: [
        { slug: 'color-tools', action: 'Adjust colors and palettes' },
        { slug: 'video-tools', action: 'Add motion and effects' },
      ],
    },
    'color-tools': {
      before: [
        { slug: 'image-tools', action: 'Edit and prepare images' },
      ],
      after: [
        { slug: 'image-tools', action: 'Apply colors to images' },
        { slug: 'video-tools', action: 'Color-grade videos' },
      ],
    },
    'pdf-tools': {
      before: [
        { slug: 'image-tools', action: 'Prepare images for PDF' },
      ],
      after: [
        { slug: 'text-tools', action: 'Extract and process PDF text' },
        { slug: 'excel-tools', action: 'Convert PDF data to Excel' },
      ],
    },
    'text-tools': {
      before: [
        { slug: 'ai-writer-tools', action: 'Generate content' },
      ],
      after: [
        { slug: 'seo-tools', action: 'Optimize for search' },
        { slug: 'pdf-tools', action: 'Export as PDF' },
      ],
    },
    'developer-tools': {
      before: [
        { slug: 'web-tools', action: 'Test web infrastructure' },
      ],
      after: [
        { slug: 'seo-tools', action: 'Optimize technical SEO' },
        { slug: 'text-tools', action: 'Document your code' },
      ],
    },
    'audio-tools': {
      before: [
        { slug: 'video-tools', action: 'Extract audio from videos' },
      ],
      after: [
        { slug: 'video-tools', action: 'Add audio to videos' },
      ],
    },
  }

  return workflows[categorySlug] || { before: [], after: [] }
}
