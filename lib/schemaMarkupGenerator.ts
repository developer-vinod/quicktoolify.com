// Enhanced Schema Markup Generator
// This file generates comprehensive schema markup for all tool pages

export function generateToolSchema(tool: {
  name: string;
  slug: string;
  description: string;
  keyword?: string;
  rating?: number;
  reviews?: string;
  features?: string[];
  category?: string;
  faqs?: Array<{ q: string; a: string }>;
}) {
  const baseUrl = 'https://www.quicktoolify.com';
  const toolUrl = `${baseUrl}/tools/${tool.slug}`;

  // Main SoftwareApplication + WebApplication schema
  const mainSchema = {
    '@context': 'https://schema.org',
    '@type': ['SoftwareApplication', 'WebApplication'],
    '@id': toolUrl,
    'name': tool.name,
    'url': toolUrl,
    'description': tool.description,
    'applicationCategory': 'Productivity',
    'applicationSubCategory': ['Utility', 'Tool', 'WebApplication'],
    'operatingSystem': 'Web',
    'browserRequirements': 'Requires a modern web browser',
    'isAccessibleForFree': true,
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
      'availability': 'https://schema.org/InStock',
      'url': toolUrl
    },
    ...(tool.rating !== undefined && tool.reviews ? { 'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': tool.rating,
      'reviewCount': parseInt(tool.reviews.replace(/[^\d]/g, ''), 10),
      'ratingCount': parseInt(tool.reviews.replace(/[^\d]/g, ''), 10)
    } } : {}),
    'author': {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      'name': 'QuickToolify',
      'url': baseUrl,
      'logo': {
        '@type': 'ImageObject',
        'url': `${baseUrl}/logo/quicktoolify-logo.png`,
        'width': 200,
        'height': 200
      },
      'sameAs': [
        'https://twitter.com/quicktoolify',
        'https://www.facebook.com/quicktoolify'
      ],
      'contactPoint': {
        '@type': 'ContactPoint',
        'contactType': 'Customer Support',
        'email': 'support@quicktoolify.com'
      }
    },
    'creator': {
      '@type': 'Organization',
      'name': 'QuickToolify',
      'url': baseUrl
    },
    'featureList': tool.features || [
      'Free forever - no hidden charges',
      'Instant processing',
      'No signup required',
      'High quality output',
      'Secure - no data storage',
      'Works on all devices',
      'Multiple format support',
      'Batch processing'
    ],
    'keywords': tool.keyword || 'free online tool',
    'potentialAction': {
      '@type': 'UseAction',
      'target': toolUrl,
      'actionPlatform': ['DesktopWebPlatform', 'MobileWebPlatform']
    },
    'inLanguage': 'en-US',
    'datePublished': new Date().toISOString(),
    'dateModified': new Date().toISOString(),
    'mainEntity': {
      '@id': toolUrl
    }
  };

  // FAQ Schema
  const faqSchema = tool.faqs && tool.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'url': toolUrl,
    'mainEntity': tool.faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a
      }
    }))
  } : null;

  // Thing schema for rich snippets
  const thingSchema = {
    '@context': 'https://schema.org',
    '@type': 'Thing',
    '@id': toolUrl,
    'name': tool.name,
    'description': tool.description,
    'url': toolUrl,
    'image': `${baseUrl}/logo/quicktoolify-logo.png`
  };

  // Breadcrumb schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': baseUrl
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': tool.category || 'Tools',
        'item': `${baseUrl}/category/${tool.category || 'all'}`
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': tool.name,
        'item': toolUrl
      }
    ]
  };

  return {
    mainSchema,
    faqSchema,
    thingSchema,
    breadcrumbSchema,
    all: [mainSchema, faqSchema, thingSchema, breadcrumbSchema].filter(Boolean)
  };
}

// Usage in tool pages:
// const schema = generateToolSchema(toolData);
// Then render each schema in <script type="application/ld+json"> tags
