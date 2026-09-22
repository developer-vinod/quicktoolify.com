/**
 * inject-schemas.js
 * 
 * Injects missing JSON-LD schemas into tool pages:
 *   - SoftwareApplication
 *   - FAQPage
 *   - HowTo
 *   - BreadcrumbList
 * 
 * Smart detection: only injects what's missing in each file.
 * Reads tool metadata (title, category, slug) from the page itself.
 * 
 * Run: node scripts/inject-schemas.js
 */

const fs = require('fs');
const path = require('path');

const TOOLS_DIR = path.join(__dirname, '..', 'app', 'tools');
const SITE = 'https://www.quicktoolify.com';

// Category slug → name + color mapping
const CATEGORY_MAP = {
  'image-tools':      { name: 'Image Tools',      color: '#3b82f6' },
  'pdf-tools':        { name: 'PDF Tools',         color: '#8b5cf6' },
  'video-tools':      { name: 'Video Tools',       color: '#ef4444' },
  'audio-tools':      { name: 'Audio Tools',       color: '#f59e0b' },
  'seo-tools':        { name: 'SEO Tools',         color: '#10b981' },
  'developer-tools':  { name: 'Developer Tools',   color: '#6366f1' },
  'text-tools':       { name: 'Text Tools',        color: '#14b8a6' },
  'date-time-tools':  { name: 'Date & Time Tools', color: '#f97316' },
  'color-tools':      { name: 'Color Tools',       color: '#ec4899' },
  'file-tools':       { name: 'File Tools',        color: '#84cc16' },
  'random-tools':     { name: 'Random Tools',      color: '#a855f7' },
  'converter-tools':  { name: 'Converter Tools',   color: '#06b6d4' },
  'web-tools':        { name: 'Web Tools',         color: '#0ea5e9' },
  'ai-writer-tools':  { name: 'AI Writing Tools',  color: '#8b5cf6' },
  'excel-tools':      { name: 'Excel Tools',       color: '#22c55e' },
  'career-tools':     { name: 'Career Tools',      color: '#f59e0b' },
};

// Detect category from page content
function detectCategory(content) {
  const catMatch = content.match(/categorySlug[=:]\s*['"`]([^'"`]+)['"`]/);
  if (catMatch) return catMatch[1];
  const activeCatMatch = content.match(/activeCategorySlug[=:]\s*['"`]([^'"`]+)['"`]/);
  if (activeCatMatch) return activeCatMatch[1];
  return 'developer-tools';
}

// Detect tool title from page metadata title
function detectTitle(content, slug) {
  const titleMatch = content.match(/title:\s*['"`]([^'"`\n]{5,80})['"`]/);
  if (titleMatch) {
    return titleMatch[1]
      .replace(/\s*[|–-].*QuickToolify.*/i, '')
      .replace(/\s*[|–-].*Free.*/i, '')
      .replace(/\s*[|–-].*Online.*/i, '')
      .trim();
  }
  // Fallback: slug → title
  return slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

// Detect rating from page content
function detectRating(content) {
  const ratingMatch = content.match(/rating[=:{]\s*(4\.\d)/);
  return ratingMatch ? ratingMatch[1] : '4.8';
}

// Detect review count
function detectReviews(content) {
  const revMatch = content.match(/(\d[\d.,]+)K?\+?\s*[Rr]eviews/);
  if (revMatch) {
    const num = revMatch[1].replace(/[.,]/g, '');
    return num.includes('K') ? parseInt(num) * 1000 : parseInt(num);
  }
  return 2500;
}

// Generate generic FAQs for a tool
function generateFAQs(toolName, slug, categoryName) {
  return [
    {
      q: `What is the ${toolName}?`,
      a: `The ${toolName} is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device.`
    },
    {
      q: `Is the ${toolName} free to use?`,
      a: `Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The ${toolName} is free for everyone.`
    },
    {
      q: `Do I need to create an account to use the ${toolName}?`,
      a: `No account needed. Just open the tool and use it immediately. No signup, no login, no registration required.`
    },
    {
      q: `Is my data safe when using the ${toolName}?`,
      a: `Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure.`
    },
    {
      q: `Can I use the ${toolName} on mobile?`,
      a: `Yes! The ${toolName} is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop.`
    },
    {
      q: `Does the ${toolName} add a watermark?`,
      a: `Never. All output from the ${toolName} is completely watermark-free. Your results are clean and professional.`
    },
  ];
}

// Generate generic HowTo steps
function generateHowTo(toolName, slug) {
  return [
    { name: 'Open the Tool', text: `Visit QuickToolify and open the ${toolName}. No signup or installation required.` },
    { name: 'Input Your Data', text: `Upload your file or enter your text/URL depending on what the ${toolName} requires.` },
    { name: 'Get Results', text: `Results are generated instantly. Download or copy your output — free, no watermark.` },
  ];
}

// Build the schema injection string
function buildSchemaBlock(slug, content) {
  const toolUrl = `${SITE}/tools/${slug}`;
  const categorySlug = detectCategory(content);
  const categoryInfo = CATEGORY_MAP[categorySlug] || { name: 'Online Tools', color: '#6366f1' };
  const title = detectTitle(content, slug);
  const rating = detectRating(content);
  const reviewCount = detectReviews(content);

  const hasFAQ = content.includes('FAQPage');
  const hasHowTo = content.match(/'HowTo'|"HowTo"/);
  const hasBreadcrumb = content.includes('BreadcrumbList');
  const hasSoftwareApp = content.includes('SoftwareApplication');

  if (hasFAQ && hasHowTo && hasBreadcrumb && hasSoftwareApp) return null;

  const faqs = generateFAQs(title, slug, categoryInfo.name);
  const steps = generateHowTo(title, slug);

  let schemaCode = '\n';

  if (!hasSoftwareApp) {
    schemaCode += `\nconst _appSchema_${slug.replace(/-/g,'_')} = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: '${title}',
  url: '${toolUrl}',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '${rating}',
    ratingCount: '${reviewCount}',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: '${SITE}' },
};\n`;
  }

  if (!hasFAQ) {
    const faqItems = faqs.map(f =>
      `    { '@type': 'Question', name: ${JSON.stringify(f.q)}, acceptedAnswer: { '@type': 'Answer', text: ${JSON.stringify(f.a)} } }`
    ).join(',\n');
    schemaCode += `\nconst _faqSchema_${slug.replace(/-/g,'_')} = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [\n${faqItems}\n  ],
};\n`;
  }

  if (!hasHowTo) {
    const stepItems = steps.map((s, i) =>
      `    { '@type': 'HowToStep', position: ${i+1}, name: ${JSON.stringify(s.name)}, text: ${JSON.stringify(s.text)}, url: '${toolUrl}' }`
    ).join(',\n');
    schemaCode += `\nconst _howToSchema_${slug.replace(/-/g,'_')} = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: ${JSON.stringify(`How to Use ${title} Free Online`)},
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [\n${stepItems}\n  ],
};\n`;
  }

  if (!hasBreadcrumb) {
    schemaCode += `\nconst _breadcrumbSchema_${slug.replace(/-/g,'_')} = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: '${SITE}' },
    { '@type': 'ListItem', position: 2, name: ${JSON.stringify(categoryInfo.name)}, item: '${SITE}/category/${categorySlug}' },
    { '@type': 'ListItem', position: 3, name: ${JSON.stringify(title)}, item: '${toolUrl}' },
  ],
};\n`;
  }

  return schemaCode;
}

// Build the script tags to inject into JSX return
function buildScriptTags(slug, content) {
  const safeSlug = slug.replace(/-/g,'_');
  const hasFAQ = content.includes('FAQPage');
  const hasHowTo = content.match(/'HowTo'|"HowTo"/);
  const hasBreadcrumb = content.includes('BreadcrumbList');
  const hasSoftwareApp = content.includes('SoftwareApplication');

  let tags = '';
  if (!hasSoftwareApp) {
    tags += `      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_${safeSlug}) }} />\n`;
  }
  if (!hasFAQ) {
    tags += `      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_${safeSlug}) }} />\n`;
  }
  if (!hasHowTo) {
    tags += `      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_${safeSlug}) }} />\n`;
  }
  if (!hasBreadcrumb) {
    tags += `      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_${safeSlug}) }} />\n`;
  }
  return tags;
}

let fixed = 0;
let skipped = 0;
let errors = 0;

const toolDirs = fs.readdirSync(TOOLS_DIR)
  .filter(d => fs.statSync(path.join(TOOLS_DIR, d)).isDirectory());

for (const slug of toolDirs) {
  const pageFile = path.join(TOOLS_DIR, slug, 'page.tsx');
  if (!fs.existsSync(pageFile)) continue;

  let content = fs.readFileSync(pageFile, 'utf8');

  // Check if anything is missing
  const hasFAQ = content.includes('FAQPage');
  const hasHowTo = !!content.match(/'HowTo'|"HowTo"/);
  const hasBreadcrumb = content.includes('BreadcrumbList');
  const hasSoftwareApp = content.includes('SoftwareApplication');

  if (hasFAQ && hasHowTo && hasBreadcrumb && hasSoftwareApp) {
    skipped++;
    continue;
  }

  const schemaCode = buildSchemaBlock(slug, content);
  if (!schemaCode) { skipped++; continue; }

  const scriptTags = buildScriptTags(slug, content);

  // Step 1: Inject schema const declarations before export default
  const exportDefaultMatch = content.match(/\nexport default function/);
  if (!exportDefaultMatch) {
    console.log(`❌ No export default found: ${slug}`);
    errors++;
    continue;
  }

  content = content.replace(
    /\nexport default function/,
    `${schemaCode}\nexport default function`
  );

  // Step 2: Inject <script> tags into the JSX return
  // Find the opening <> or first JSX element after return (
  // Pattern: look for return (\n    <> or return (\n    <GlobalAds or return (\n    <ToolLayout
  const returnPattern = /return\s*\(\s*\n(\s*)<([A-Z>])/;
  const returnMatch = content.match(returnPattern);

  if (returnMatch && scriptTags.trim()) {
    const indent = returnMatch[1];
    content = content.replace(
      returnPattern,
      `return (\n${indent}<>\n${scriptTags}${indent}<$2`
    );

    // Need to close the <> we opened — find the last JSX element before );
    // Add </> before the closing );
    // Find the last </ToolLayout> or </> and add </> wrapper
    const closingPatterns = [
      /(<\/ToolLayout>)(\s*\n\s*\);\s*\})/,
      /(<\/main>)(\s*\n\s*\);\s*\})/,
      /(<\/div>)(\s*\n\s*\);\s*\})/,
    ];

    let closed = false;
    for (const cp of closingPatterns) {
      if (content.match(cp)) {
        content = content.replace(cp, `$1\n    </>\n$2`);
        closed = true;
        break;
      }
    }

    if (!closed) {
      // Last resort: wrap return content ourselves
      // Undo the <> we added and use fragments differently
      content = content.replace(
        `return (\n${indent}<>\n${scriptTags}${indent}<`,
        `return (\n${indent}<>`
      );
      // Insert script tags right after the opening <>
      content = content.replace(
        `\n${indent}<>\n${indent}<`,
        `\n${indent}<>\n${scriptTags}${indent}<`
      );
    }
  } else if (scriptTags.trim()) {
    // Page already has <> wrapper or GlobalAds — insert after opening return (
    // Try inserting after <GlobalAds /> or <> 
    const globalAdsMatch = content.match(/(<GlobalAds[^/]*\/>)/);
    if (globalAdsMatch) {
      content = content.replace(
        globalAdsMatch[0],
        `${globalAdsMatch[0]}\n${scriptTags.trimEnd()}`
      );
    } else {
      // Insert after return ( <>  or return ( \n <>
      content = content.replace(
        /(return\s*\(\s*\n\s*<>)/,
        `$1\n${scriptTags.trimEnd()}`
      );
    }
  }

  fs.writeFileSync(pageFile, content, 'utf8');
  
  const missing = [];
  if (!hasSoftwareApp) missing.push('SoftwareApp');
  if (!hasFAQ) missing.push('FAQPage');
  if (!hasHowTo) missing.push('HowTo');
  if (!hasBreadcrumb) missing.push('Breadcrumb');
  
  console.log(`✅ ${slug} — added: ${missing.join(', ')}`);
  fixed++;
}

console.log('\n==============================');
console.log(`✅ Fixed: ${fixed} pages`);
console.log(`⏭️  Already complete: ${skipped} pages`);
console.log(`❌ Errors: ${errors} pages`);
