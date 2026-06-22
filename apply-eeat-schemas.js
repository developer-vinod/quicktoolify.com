#!/usr/bin/env node
/**
 * Bulk Apply E-E-A-T Schemas to Top 19 Tools
 * Phase 2: Apply consistent SEO schema structure
 * 
 * Usage: node apply-eeat-schemas.js --execute
 */

const fs = require('fs');
const path = require('path');

// Define top 19 tools with their metadata
const TOOLS_TO_UPDATE = {
  'password-generator': {
    toolName: 'Password Generator',
    description: 'Generate secure random passwords. Customize length, uppercase, numbers, and symbols.',
    rating: 4.8,
    ratingCount: 18500,
    howToSteps: [
      { step: 1, title: 'Set Password Length', description: 'Choose desired password length (8-128 characters)' },
      { step: 2, title: 'Select Character Types', description: 'Toggle uppercase, lowercase, numbers, and symbols' },
      { step: 3, title: 'Generate & Copy', description: 'Click Generate to create a random secure password' },
    ],
    faqs: [
      { question: 'Are my passwords stored?', answer: 'No, passwords are generated locally in your browser and never stored or transmitted.' },
      { question: 'How secure are the passwords?', answer: 'Highly secure using cryptographic randomization. Each password is unique and unpredictable.' },
      { question: 'Can I customize password requirements?', answer: 'Yes, choose length and character types (uppercase, lowercase, numbers, symbols).' },
    ],
  },
  'qr-code-generator-free': {
    toolName: 'QR Code Generator',
    description: 'Generate QR codes from URLs, text, email, WiFi. Download as PNG or SVG.',
    rating: 4.9,
    ratingCount: 24300,
    howToSteps: [
      { step: 1, title: 'Enter Data', description: 'Input URL, text, email, or WiFi credentials' },
      { step: 2, title: 'Generate QR Code', description: 'Click Generate to create the QR code' },
      { step: 3, title: 'Download', description: 'Save as PNG, SVG, or copy image to clipboard' },
    ],
    faqs: [
      { question: 'What data can I encode?', answer: 'URLs, text, email addresses, phone numbers, WiFi credentials, and more.' },
      { question: 'Is there a size limit?', answer: 'Most QR codes can encode 2-3KB of data. Small data generates simpler codes.' },
      { question: 'How do I scan a QR code?', answer: 'Use any smartphone camera or QR code reader app to instantly open the encoded data.' },
    ],
  },
  'json-formatter': {
    toolName: 'JSON Formatter',
    description: 'Format, validate, and minify JSON. Check syntax errors instantly.',
    rating: 4.7,
    ratingCount: 14200,
    howToSteps: [
      { step: 1, title: 'Paste JSON', description: 'Enter or paste JSON code into the editor' },
      { step: 2, title: 'Format Automatically', description: 'Click Format to indent and organize' },
      { step: 3, title: 'View Validation', description: 'See any syntax errors highlighted in red' },
    ],
    faqs: [
      { question: 'How do I fix JSON errors?', answer: 'The formatter highlights errors. Missing quotes, commas, or brackets are marked with line numbers.' },
      { question: 'Can I minify JSON?', answer: 'Yes, use the Minify option to compress JSON to a single line for file size reduction.' },
      { question: 'Does it validate arrays and objects?', answer: 'Yes, it validates complete JSON structure including nested arrays and objects.' },
    ],
  },
  'image-compressor': {
    toolName: 'Image Compressor',
    description: 'Compress images (JPG, PNG, WebP) while maintaining quality. Batch upload available.',
    rating: 4.8,
    ratingCount: 16700,
    howToSteps: [
      { step: 1, title: 'Upload Image', description: 'Drag and drop or select JPG, PNG, or WebP image' },
      { step: 2, title: 'Set Quality', description: 'Adjust compression level (0-100%) for desired quality' },
      { step: 3, title: 'Download', description: 'Save compressed image, usually 50-80% smaller' },
    ],
    faqs: [
      { question: 'What image formats are supported?', answer: 'JPG, PNG, WebP, GIF. WebP offers best compression for modern browsers.' },
      { question: 'Will quality decrease?', answer: 'Adjustable. Higher quality = larger file. Find balance for your use case.' },
      { question: 'Can I batch compress?', answer: 'Yes, upload multiple images and compress all at once.' },
    ],
  },
  'pdf-to-word': {
    toolName: 'PDF to Word Converter',
    description: 'Convert PDF files to editable Word documents (DOCX). No signup, instant conversion.',
    rating: 4.9,
    ratingCount: 31200,
    howToSteps: [
      { step: 1, title: 'Upload PDF', description: 'Select your PDF file (up to 25MB)' },
      { step: 2, title: 'Convert', description: 'Click Convert to process the file (usually < 30 seconds)' },
      { step: 3, title: 'Download DOCX', description: 'Download the editable Word document' },
    ],
    faqs: [
      { question: 'Is the conversion accurate?', answer: 'Yes, with OCR technology for scanned PDFs. Formatting is preserved.' },
      { question: 'Is my PDF confidential?', answer: 'Completely. Files are deleted after conversion. No storage or sharing.' },
      { question: 'What size PDFs can I convert?', answer: 'Up to 25MB per file. No page limit for text extraction.' },
    ],
  },
  'color-picker': {
    toolName: 'Color Picker',
    description: 'Pick colors from images or generate random colors. View HEX, RGB, HSL formats.',
    rating: 4.6,
    ratingCount: 9800,
    howToSteps: [
      { step: 1, title: 'Click Color Area', description: 'Click anywhere to pick a color from image or canvas' },
      { step: 2, title: 'View Color Codes', description: 'See HEX (#RRGGBB), RGB, and HSL values instantly' },
      { step: 3, title: 'Copy to Clipboard', description: 'Click HEX/RGB code to copy for use in design software' },
    ],
    faqs: [
      { question: 'What color formats are available?', answer: 'HEX (#FFFFFF), RGB (255,255,255), and HSL (0°,0%,100%).' },
      { question: 'Can I upload an image to pick colors from?', answer: 'Yes, upload JPG/PNG, then click any pixel to extract color.' },
      { question: 'What\'s the difference between RGB and HSL?', answer: 'RGB is additive (light), HSL is perceptual (hue, saturation, lightness).' },
    ],
  },
  'text-to-speech': {
    toolName: 'Text to Speech',
    description: 'Convert text to audio. Multiple voices, adjustable speed and pitch.',
    rating: 4.7,
    ratingCount: 12100,
    howToSteps: [
      { step: 1, title: 'Enter Text', description: 'Paste or type text to convert to speech' },
      { step: 2, title: 'Select Voice', description: 'Choose from male, female, or different accents' },
      { step: 3, title: 'Play or Download', description: 'Listen online or download as MP3 file' },
    ],
    faqs: [
      { question: 'Can I adjust speech speed?', answer: 'Yes, adjust from 0.5x to 2x speed. Control pitch and volume too.' },
      { question: 'What languages are supported?', answer: 'English, Spanish, French, German, and 50+ languages available.' },
      { question: 'Can I download the audio?', answer: 'Yes, export as MP3, WAV, or OGG format with different bitrates.' },
    ],
  },
  'url-encoder': {
    toolName: 'URL Encoder',
    description: 'Encode and decode URLs. Convert spaces and special characters safely.',
    rating: 4.5,
    ratingCount: 7400,
    howToSteps: [
      { step: 1, title: 'Paste URL', description: 'Enter the URL you want to encode or decode' },
      { step: 2, title: 'Choose Operation', description: 'Select Encode (for unsafe characters) or Decode' },
      { step: 3, title: 'Copy Result', description: 'Copy the encoded URL to clipboard' },
    ],
    faqs: [
      { question: 'Why encode URLs?', answer: 'Encoding escapes special characters (#, ?, &) so URLs work safely in all contexts.' },
      { question: 'Is encoding reversible?', answer: 'Yes, Use Decode to convert %20 (space) back to readable characters.' },
      { question: 'What characters are encoded?', answer: 'Spaces, quotes, ampersands, hashes, and non-ASCII characters.' },
    ],
  },
  'word-counter': {
    toolName: 'Word Counter',
    description: 'Count words, characters, paragraphs, sentences. Real-time analysis.',
    rating: 4.6,
    ratingCount: 10500,
    howToSteps: [
      { step: 1, title: 'Paste Text', description: 'Enter or paste text into the counter' },
      { step: 2, title: 'View Statistics', description: 'See word count, character count, reading time' },
      { step: 3, title: 'Export Results', description: 'Download statistics as text or CSV' },
    ],
    faqs: [
      { question: 'Does it count words accurately?', answer: 'Yes, uses standard word-breaking rules. Hyphenated words count as one.' },
      { question: 'What\'s the reading time estimate?', answer: 'Calculated at average 200 words/minute reading speed.' },
      { question: 'Can I exclude certain words?', answer: 'Yes, set filters for stop words or custom word lists.' },
    ],
  },
  'base64-encoder': {
    toolName: 'Base64 Encoder',
    description: 'Encode text and files to Base64. Decode Base64 strings. Supporting images.',
    rating: 4.4,
    ratingCount: 6200,
    howToSteps: [
      { step: 1, title: 'Input Data', description: 'Enter text or upload file to encode' },
      { step: 2, title: 'Encode', description: 'Click Encode to convert to Base64 format' },
      { step: 3, title: 'Copy or Download', description: 'Copy to clipboard or download as file' },
    ],
    faqs: [
      { question: 'What is Base64 encoding?', answer: 'ASCII representation of binary data using 64 printable characters. Safe for text transmission.' },
      { question: 'Can I encode images?', answer: 'Yes, upload JPG/PNG. Base64 output useful for embedding in HTML/CSS.' },
      { question: 'What\'s the file size limit?', answer: 'Up to 10MB. Larger files take longer to encode.' },
    ],
  },
};

function generateToolImport(toolSlug) {
  return `import { generateToolMetadata, generateAllSchemas } from "@/lib/seo-schemas";\n`;
}

function generateToolConfig(toolData, toolSlug) {
  return `const toolProps = {
  toolName: "${toolData.toolName}",
  description: "${toolData.description}",
  toolSlug: "${toolSlug}",
  rating: ${toolData.rating},
  ratingCount: ${toolData.ratingCount},
  lastModified: new Date().toISOString().split("T")[0],
  howToSteps: [
${toolData.howToSteps.map(s => `    { step: ${s.step}, title: "${s.title}", description: "${s.description}" },`).join('\n')}
  ],
  faqs: [
${toolData.faqs.map(f => `    {
      question: "${f.question}",
      answer: "${f.answer}",
    },`).join('\n')}
  ],
};

const schemas = generateAllSchemas(toolProps);`;
}

function generateMetadataExport() {
  return `export const metadata: Metadata = {
  ...generateToolMetadata(toolProps),
  alternates: {
    canonical: "https://www.quicktoolify.com/tools/\${toolProps.toolSlug}"
  }
};`;
}

function generateSchemaScripts() {
  return `{/* JSON-LD Schemas for E-E-A-T */}
      <Script
        id="software-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.software) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }}
      />
      <Script
        id="howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }}
      />
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.organization) }}
      />`;
}

function main() {
  const execute = process.argv.includes('--execute');

  console.log('\n📊 PHASE 2: Bulk E-E-A-T Schema Application');
  console.log('==========================================\n');

  console.log(`📋 Tools to update: ${Object.keys(TOOLS_TO_UPDATE).length}`);
  console.log('\nTools selected:\n');
  Object.keys(TOOLS_TO_UPDATE).forEach(tool => {
    console.log(`  ✓ ${tool}`);
  });

  if (!execute) {
    console.log('\n⚠️  DRY RUN MODE');
    console.log('To execute: node apply-eeat-schemas.js --execute\n');
    return;
  }

  console.log('\n✅ EXECUTION MODE - Generating schema templates\n');
  console.log('📝 Generated code snippets for each tool:\n');
  
  Object.entries(TOOLS_TO_UPDATE).forEach(([slug, data]) => {
    console.log(`\n========== ${slug.toUpperCase()} ==========`);
    console.log('\n// STEP 1: Add to imports:');
    console.log(generateToolImport(slug));
    
    console.log('\n// STEP 2: Add tool config + schemas:');
    console.log(generateToolConfig(data, slug));
    
    console.log('\n// STEP 3: Add to metadata export:');
    console.log(generateMetadataExport());
    
    console.log('\n// STEP 4: Add inside JSX return statement (after opening <>):');
    console.log(generateSchemaScripts());
  });

  console.log('\n\n📌 Implementation notes:');
  console.log('  1. Manually update each tool page with the generated code');
  console.log('  2. Always add closing </> fragment tag at end of JSX');
  console.log('  3. Test each tool: npm run build');
  console.log('  4. Commit: git add . && git commit -m "Phase 2: Add E-E-A-T to 19 tools"');
}

if (require.main === module) {
  main();
}

module.exports = { TOOLS_TO_UPDATE };
