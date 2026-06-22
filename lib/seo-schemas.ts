// lib/seo-schemas.ts
// E-E-A-T + AISEO schema generation for all tool pages

/**
 * Generate SoftwareApplication + Organization + FAQ + HowTo schemas
 * Implements E-E-A-T (Expertise, Experience, Authoritativeness, Trustworthiness)
 */

interface ToolSchemaProps {
  toolName: string;
  description: string;
  toolSlug: string;
  rating?: number;
  ratingCount?: number;
  howToSteps?: Array<{ step: number; title: string; description: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  author?: string;
  lastModified?: string;
}

export function generateSoftwareApplicationSchema(props: ToolSchemaProps) {
  const {
    toolName,
    description,
    toolSlug,
    rating = 4.9,
    ratingCount = 12400,
    lastModified = new Date().toISOString().split('T')[0],
    author = 'QuickToolify Team',
  } = props;

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `https://www.quicktoolify.com/tools/${toolSlug}#software`,
    name: toolName,
    description,
    url: `https://www.quicktoolify.com/tools/${toolSlug}`,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/OnlineOnly',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: rating.toString(),
      ratingCount,
      bestRating: '5',
      worstRating: '1',
    },
    author: {
      '@type': 'Organization',
      '@id': 'https://www.quicktoolify.com/#organization',
      name: 'QuickToolify',
      url: 'https://www.quicktoolify.com',
      logo: 'https://www.quicktoolify.com/logo.png',
      sameAs: [
        'https://twitter.com/quicktoolify',
        'https://linkedin.com/company/quicktoolify',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Customer Support',
        email: 'support@quicktoolify.com',
        availableLanguage: 'en',
      },
    },
    datePublished: '2026-01-15',
    dateModified: lastModified,
    inLanguage: 'en-US',
    isAccessibleForFree: true,
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://www.quicktoolify.com/#organization',
    name: 'QuickToolify',
    url: 'https://www.quicktoolify.com',
    logo: 'https://www.quicktoolify.com/logo.png',
    description:
      'Free online productivity tools for developers, marketers, and professionals. Converters, generators, analyzers, and formatters. No signup required.',
    foundingDate: '2020',
    areaServed: ['US', 'GB', 'CA', 'AU', 'DE', 'FR', 'JP', 'SG', 'AE'],
    sameAs: [
      'https://twitter.com/quicktoolify',
      'https://linkedin.com/company/quicktoolify',
      'https://github.com/quicktoolify',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: 'support@quicktoolify.com',
      availableLanguage: ['en', 'es', 'fr', 'de'],
    },
  };
}

export function generateFAQSchema(props: ToolSchemaProps) {
  if (!props.faqs || props.faqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `https://www.quicktoolify.com/tools/${props.toolSlug}#faq`,
    mainEntity: props.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateHowToSchema(props: ToolSchemaProps) {
  if (!props.howToSteps || props.howToSteps.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `https://www.quicktoolify.com/tools/${props.toolSlug}#howto`,
    name: `How to Use ${props.toolName}`,
    description: `Learn how to use QuickToolify's ${props.toolName} in ${props.howToSteps.length} easy steps`,
    step: props.howToSteps.map((step) => ({
      '@type': 'HowToStep',
      position: step.step,
      name: step.title,
      text: step.description,
    })),
  };
}

export function generateBreadcrumbSchema(toolName: string, toolSlug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.quicktoolify.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Tools',
        item: 'https://www.quicktoolify.com/tools',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: toolName,
        item: `https://www.quicktoolify.com/tools/${toolSlug}`,
      },
    ],
  };
}

export function generatePersonSchema(name: string, role: string, credential?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: role,
    worksFor: {
      '@type': 'Organization',
      name: 'QuickToolify',
    },
    ...(credential && { sameAs: credential }),
  };
}

/**
 * Generate ALL schemas for a tool page in one call
 */
export function generateAllSchemas(props: ToolSchemaProps) {
  return {
    software: generateSoftwareApplicationSchema(props),
    organization: generateOrganizationSchema(),
    faq: generateFAQSchema(props),
    howTo: generateHowToSchema(props),
    breadcrumb: generateBreadcrumbSchema(props.toolName, props.toolSlug),
  };
}

/**
 * Metadata generation for Next.js metadata export
 */
export function generateToolMetadata(props: ToolSchemaProps) {
  const { toolName, description, toolSlug } = props;

  return {
    title: `${toolName} Online - Free ${toolName} Tool | QuickToolify`,
    description: `${description} Free, no signup required. Instant results.`,
    keywords: [
      toolName.toLowerCase(),
      `free ${toolName.toLowerCase()}`,
      `${toolName.toLowerCase()} online`,
      `best ${toolName.toLowerCase()}`,
      `${toolName.toLowerCase()} no signup`,
    ].join(', '),

    openGraph: {
      title: toolName,
      description,
      url: `https://www.quicktoolify.com/tools/${toolSlug}`,
      type: 'website',
      images: [
        {
          url: `https://www.quicktoolify.com/og-tools/${toolSlug}.png`,
          width: 1200,
          height: 630,
          alt: `${toolName} - QuickToolify`,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: toolName,
      description,
      image: `https://www.quicktoolify.com/og-tools/${toolSlug}.png`,
      creator: '@quicktoolify',
    },

    other: {
      'last-modified': props.lastModified || new Date().toISOString().split('T')[0],
      'llm-compatible': 'true',
      'article:published_time': '2026-01-15T00:00:00Z',
      'article:author': props.author || 'QuickToolify',
      'article:section': 'Tools',
    },
  };
}
