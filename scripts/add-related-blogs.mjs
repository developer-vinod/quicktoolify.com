/**
 * add-related-blogs.mjs
 * Adds RelatedBlogPosts component to top tool pages
 */
import { readFileSync, writeFileSync } from 'fs'

const TOOLS_DIR = 'e:/xampp/htdocs/New quicktoolify/app/tools'

// Top tools to add RelatedBlogPosts to (highest traffic potential)
const tools = [
  { slug: 'pdf-compressor',        category: 'pdf-tools' },
  { slug: 'merge-pdf',             category: 'pdf-tools' },
  { slug: 'image-background-remover', category: 'image-tools' },
  { slug: 'word-counter',          category: 'text-tools' },
  { slug: 'grammar-checker',       category: 'text-tools' },
  { slug: 'age-calculator',        category: 'calculator-tools' },
  { slug: 'youtube-downloader',    category: 'video-tools' },
  { slug: 'json-formatter',        category: 'developer-tools' },
  { slug: 'password-generator',    category: 'security-tools' },
  { slug: 'ai-image-generator',    category: 'image-tools' },
  { slug: 'image-resizer',         category: 'image-tools' },
  { slug: 'pdf-to-jpg',            category: 'pdf-tools' },
  { slug: 'split-pdf',             category: 'pdf-tools' },
  { slug: 'word-to-pdf',           category: 'pdf-tools' },
  { slug: 'video-to-mp3',          category: 'video-tools' },
  { slug: 'youtube-monetization-checker', category: 'video-tools' },
]

let updated = 0

for (const { slug, category } of tools) {
  const filePath = `${TOOLS_DIR}/${slug}/page.tsx`.replace(/\//g, '\\')
  
  try {
    let content = readFileSync(filePath, 'utf8')
    
    // Skip if already has RelatedBlogPosts
    if (content.includes('RelatedBlogPosts')) {
      console.log(`SKIP (already has): ${slug}`)
      continue
    }
    
    // Add import after RelatedTools import
    if (!content.includes("import RelatedBlogPosts")) {
      content = content.replace(
        "import RelatedTools from '@/components/RelatedTools'",
        "import RelatedTools from '@/components/RelatedTools'\nimport RelatedBlogPosts from '@/components/RelatedBlogPosts'"
      )
    }
    
    // Add component before CTABanner or at end of ToolLayout
    const insertAfter = [
      // Try after RelatedTools closing tag + SimpleAdSlots
      /<\/RelatedTools>\s*\n(\s*<SimpleAdSlots position="between" \/>)/,
      // Try after RelatedTools closing tag directly
      /(<\/RelatedTools>)\s*\n(\s*<FAQ)/,
      // Try after FAQ
      /(<\/FAQ>)\s*\n(\s*<SimpleAdSlots)/,
    ]
    
    let inserted = false
    for (const pattern of insertAfter) {
      if (pattern.test(content)) {
        content = content.replace(pattern, (match, g1, g2) => {
          const indent = '        '
          return `${g1}\n\n${indent}<RelatedBlogPosts toolSlug="${slug}" toolCategory="${category}" />\n${g2}`
        })
        inserted = true
        break
      }
    }
    
    if (!inserted) {
      // Fallback: before CTABanner
      content = content.replace(
        /(\s*)(<CTABanner)/,
        `\n        <RelatedBlogPosts toolSlug="${slug}" toolCategory="${category}" />\n$1$2`
      )
      inserted = true
    }
    
    writeFileSync(filePath, content, 'utf8')
    updated++
    console.log(`✅ ${slug}`)
  } catch (e) {
    console.log(`ERROR: ${slug} — ${e.message}`)
  }
}

console.log(`\nUpdated: ${updated}/${tools.length}`)
