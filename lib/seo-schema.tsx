/**
 * Structured Data / JSON-LD Schema Builders for SEO
 * Reusable components for common schema types: Tool/Product, FAQ, HowTo, Article, etc.
 */

export interface ToolSchemaProps {
  name: string;
  description: string;
  url: string;
  image?: string;
  provider?: string;
  category?: string;
  aggregateRating?: {
    ratingValue: number;
    ratingCount: number;
  };
}

export interface FAQSchemaProps {
  items: Array<{
    question: string;
    answer: string;
  }>;
  url?: string;
}

export interface HowToSchemaProps {
  name: string;
  description: string;
  image?: string;
  totalTime?: string; // PT1H30M format
  steps: Array<{
    name: string;
    text: string;
    image?: string;
  }>;
}

export interface ArticleSchemaProps {
  title: string;
  description: string;
  image?: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
  keywords?: string[];
}

/**
 * Generate Tool/Product schema for individual tools
 */
export function getToolSchema({
  name,
  description,
  url,
  image,
  provider = 'QuickToolify',
  category,
  aggregateRating,
}: ToolSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    url,
    ...(image && { image }),
    applicationCategory: category || 'Utility',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    ...(aggregateRating && { aggregateRating }),
    provider: {
      '@type': 'Organization',
      name: provider,
    },
  };
}

/**
 * Generate FAQ schema for FAQ sections
 */
export function getFAQSchema({ items, url }: FAQSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(url && { url }),
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Generate HowTo schema for tutorials
 */
export function getHowToSchema({
  name,
  description,
  image,
  totalTime,
  steps,
}: HowToSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    ...(image && { image }),
    ...(totalTime && { totalTime }),
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      ...(step.image && { image: step.image }),
    })),
  };
}

/**
 * Generate Article schema for blog posts
 */
export function getArticleSchema({
  title,
  description,
  image,
  author,
  datePublished,
  dateModified,
  keywords,
}: ArticleSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: title,
    description,
    image: image || '/logo/quicktoolify-logo.png',
    ...(author && { author: { '@type': 'Person', name: author } }),
    datePublished: datePublished || new Date().toISOString(),
    dateModified: dateModified || new Date().toISOString(),
    ...(keywords && { keywords: keywords.join(', ') }),
  };
}

/**
 * Generate Breadcrumb schema
 */
export function getBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate AggregateRating schema
 */
export function getAggregateRatingSchema(
  ratingValue: number,
  ratingCount: number,
  bestRating = 5
) {
  return {
    '@type': 'AggregateRating',
    ratingValue: Math.min(ratingValue, bestRating),
    bestRating,
    ratingCount,
  };
}

/**
 * React component to inject schema into page
 */
export function SchemaScript({
  schema,
}: {
  schema: Record<string, any>;
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
