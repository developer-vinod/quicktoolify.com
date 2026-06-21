/**
 * Comprehensive SEO Metadata for all 200+ tools
 * Includes keyword-rich titles, descriptions, and breadcrumb data
 */

export interface ToolSEOMetadata {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  breadcrumbLabel: string;
  alternateUrls: string[]; // Keyword-rich aliases to redirect from
}

export const SEO_TOOL_METADATA: Record<string, ToolSEOMetadata> = {
  'age-calculator': {
    slug: 'age-calculator',
    title: 'Age Calculator - Calculate Your Age Instantly Online',
    description: 'Free online age calculator to determine your exact age in years, months, and days. Quick and accurate age computation tool.',
    keywords: ['age calculator', 'calculate age', 'age in days', 'age checker', 'birthday calculator', 'how old am I'],
    breadcrumbLabel: 'Age Calculator',
    alternateUrls: ['/tools/calculate-my-age', '/tools/age-calculator-online', '/tools/birthday-age-calculator'],
  },
  'password-generator': {
    slug: 'password-generator',
    title: 'Free Secure Password Generator - Create Strong Passwords Online',
    description: 'Generate secure, random passwords with custom length and character types. Protect your accounts with strong password generation.',
    keywords: ['password generator', 'secure password', 'random password', 'strong password generator', 'password maker', 'online password generator'],
    breadcrumbLabel: 'Password Generator',
    alternateUrls: ['/tools/secure-password-generator', '/tools/random-password-maker', '/tools/strong-password-generator-free'],
  },
  'json-formatter': {
    slug: 'json-formatter',
    title: 'JSON Formatter & Beautifier - Validate & Format JSON Online',
    description: 'Format, validate, and beautify JSON code instantly. Check JSON syntax and make your code readable and organized.',
    keywords: ['json formatter', 'json beautifier', 'json validator', 'format json', 'json tool', 'json minifier'],
    breadcrumbLabel: 'JSON Formatter',
    alternateUrls: ['/tools/json-formatter-tool', '/tools/json-beautifier', '/tools/json-validator-formatter'],
  },
  'ai-summarizer': {
    slug: 'ai-summarizer',
    title: 'Free AI Text Summarizer - Summarize Content Online',
    description: 'Instantly summarize long texts, articles, and documents using advanced AI. Get concise summaries in seconds.',
    keywords: ['ai summarizer', 'text summarizer', 'summarize text', 'ai summary tool', 'content summarizer', 'document summarizer'],
    breadcrumbLabel: 'AI Summarizer',
    alternateUrls: ['/tools/free-text-summarizer', '/tools/ai-content-summarizer', '/tools/document-summarizer-tool'],
  },
  'article-generator': {
    slug: 'article-generator',
    title: 'Free Article Generator - Write Articles Instantly Online',
    description: 'Generate complete, SEO-optimized articles automatically. Perfect for content creators, bloggers, and marketers.',
    keywords: ['article generator', 'ai article writer', 'automatic article writing', 'content generator', 'blog post generator', 'article writing tool'],
    breadcrumbLabel: 'Article Generator',
    alternateUrls: ['/tools/free-article-writer', '/tools/ai-article-generator-tool', '/tools/auto-article-writer'],
  },
  'image-compressor': {
    slug: 'image-compressor',
    title: 'Free Image Compressor - Compress Images Online Without Quality Loss',
    description: 'Compress and optimize images online instantly. Reduce file size while maintaining quality for faster web loading.',
    keywords: ['image compressor', 'compress image', 'image optimizer', 'reduce image size', 'online image compression', 'photo compressor'],
    breadcrumbLabel: 'Image Compressor',
    alternateUrls: ['/tools/free-image-compressor', '/tools/online-photo-compressor', '/tools/image-size-reducer-tool'],
  },
  'qr-code-generator-free': {
    slug: 'qr-code-generator-free',
    title: 'Free QR Code Generator - Create QR Codes Online',
    description: 'Generate QR codes instantly for URLs, text, WiFi, and more. Free QR code maker with custom options.',
    keywords: ['qr code generator', 'create qr code', 'free qr code', 'qr code maker', 'qr code creator', 'online qr generator'],
    breadcrumbLabel: 'QR Code Generator',
    alternateUrls: ['/tools/qr-code-maker', '/tools/free-qr-code-generator-online', '/tools/qr-code-creator'],
  },
  'barcode-generator': {
    slug: 'barcode-generator',
    title: 'Free Barcode Generator - Generate Barcodes Online',
    description: 'Create barcodes online for free. Support for multiple barcode formats including EAN, Code128, UPC, and more.',
    keywords: ['barcode generator', 'create barcode', 'free barcode maker', 'barcode creator', 'online barcode generator', 'ean barcode generator'],
    breadcrumbLabel: 'Barcode Generator',
    alternateUrls: ['/tools/barcode-maker-free', '/tools/online-barcode-creator', '/tools/ean-barcode-generator-tool'],
  },
  'resume-builder': {
    slug: 'resume-builder',
    title: 'Free Resume Builder - Create Professional Resumes Online',
    description: 'Build a professional resume in minutes with our easy-to-use resume builder. Download or share your resume instantly.',
    keywords: ['resume builder', 'free resume maker', 'online resume builder', 'cv builder', 'resume generator', 'professional resume creator'],
    breadcrumbLabel: 'Resume Builder',
    alternateUrls: ['/tools/free-resume-builder', '/tools/online-cv-builder', '/tools/resume-generator-free'],
  },
  'color-picker': {
    slug: 'color-picker',
    title: 'Free Color Picker Tool - Pick Colors Online',
    description: 'Pick, select, and analyze colors online. Get HEX, RGB, and other color codes instantly.',
    keywords: ['color picker', 'pick color', 'color selector', 'hex color picker', 'color code picker', 'online color picker'],
    breadcrumbLabel: 'Color Picker',
    alternateUrls: ['/tools/free-color-picker', '/tools/hex-color-picker-tool', '/tools/online-color-selector'],
  },
  'word-counter': {
    slug: 'word-counter',
    title: 'Free Word Counter Tool - Count Words, Characters, Sentences',
    description: 'Count words, characters, sentences, and paragraphs instantly. Essential tool for writers and content creators.',
    keywords: ['word counter', 'count words', 'character counter', 'word count tool', 'text counter', 'online word counter'],
    breadcrumbLabel: 'Word Counter',
    alternateUrls: ['/tools/free-word-counter-tool', '/tools/character-counter-online', '/tools/text-statistics-tool'],
  },
  'unit-converter': {
    slug: 'unit-converter',
    title: 'Universal Unit Converter - Convert Units Online',
    description: 'Convert between different units of measurements instantly. Length, weight, temperature, volume and more.',
    keywords: ['unit converter', 'convert units', 'measurement converter', 'temperature converter', 'length converter', 'online unit converter'],
    breadcrumbLabel: 'Unit Converter',
    alternateUrls: ['/tools/free-unit-converter', '/tools/measurement-converter-tool', '/tools/universal-converter-online'],
  },
  'pdf-compressor': {
    slug: 'pdf-compressor',
    title: 'Free PDF Compressor - Compress PDF Files Online',
    description: 'Reduce PDF file size instantly while maintaining quality. Free online PDF compression tool.',
    keywords: ['pdf compressor', 'compress pdf', 'reduce pdf size', 'pdf optimizer', 'free pdf compressor', 'online pdf compression'],
    breadcrumbLabel: 'PDF Compressor',
    alternateUrls: ['/tools/free-pdf-compressor-online', '/tools/pdf-optimizer-tool', '/tools/reduce-pdf-size'],
  },
  'image-resizer': {
    slug: 'image-resizer',
    title: 'Free Image Resizer - Resize Images Online',
    description: 'Resize images to any dimension instantly. Batch resize multiple images with custom width and height.',
    keywords: ['image resizer', 'resize image', 'image size tool', 'photo resizer', 'online image resizer', 'batch image resize'],
    breadcrumbLabel: 'Image Resizer',
    alternateUrls: ['/tools/free-image-resizer', '/tools/online-photo-resizer-tool', '/tools/resize-photo-online'],
  },
  'text-to-speech': {
    slug: 'text-to-speech',
    title: 'Free Text to Speech Converter - Convert Text to Audio',
    description: 'Convert text to natural-sounding speech instantly. Multiple voices and languages supported.',
    keywords: ['text to speech', 'tts converter', 'convert text to audio', 'speech generator', 'voice generator', 'free text to speech'],
    breadcrumbLabel: 'Text to Speech',
    alternateUrls: ['/tools/free-text-to-speech', '/tools/tts-converter-online', '/tools/voice-generator-tool'],
  },
  'plagiarism-checker': {
    slug: 'plagiarism-checker',
    title: 'Free Plagiarism Checker - Check for Copied Content Online',
    description: 'Detect plagiarism in your text instantly. Compare content against millions of sources.',
    keywords: ['plagiarism checker', 'check plagiarism', 'plagiarism detector', 'copy checker', 'duplicate content checker', 'plagiarism detection'],
    breadcrumbLabel: 'Plagiarism Checker',
    alternateUrls: ['/tools/free-plagiarism-checker-tool', '/tools/plagiarism-detector-online', '/tools/copy-detection-checker'],
  },
  'url-encoder': {
    slug: 'url-encoder',
    title: 'URL Encoder & Decoder - Encode/Decode URLs Online',
    description: 'Encode and decode URLs instantly. Convert special characters to URL-safe format.',
    keywords: ['url encoder', 'url decoder', 'encode url', 'decode url', 'url encoding', 'percent encoding tool'],
    breadcrumbLabel: 'URL Encoder',
    alternateUrls: ['/tools/url-encoder-decoder-tool', '/tools/free-url-encoder', '/tools/online-url-converter'],
  },
  'xml-to-json': {
    slug: 'xml-to-json',
    title: 'XML to JSON Converter - Convert XML to JSON Online',
    description: 'Convert XML data to JSON format instantly. Simple and fast XML to JSON transformation.',
    keywords: ['xml to json', 'convert xml to json', 'xml json converter', 'xml parser', 'json converter', 'xml transformation'],
    breadcrumbLabel: 'XML to JSON',
    alternateUrls: ['/tools/free-xml-to-json-converter', '/tools/xml-json-converter-tool', '/tools/convert-xml-to-json-online'],
  },
  'csv-to-json-converter': {
    slug: 'csv-to-json-converter',
    title: 'CSV to JSON Converter - Convert CSV to JSON Online',
    description: 'Convert CSV files to JSON format instantly. Handle large datasets with ease.',
    keywords: ['csv to json', 'convert csv to json', 'csv json converter', 'csv parser', 'json formatter', 'data converter'],
    breadcrumbLabel: 'CSV to JSON',
    alternateUrls: ['/tools/free-csv-to-json-converter', '/tools/csv-json-converter-tool', '/tools/convert-csv-to-json-online'],
  },
  'base64-encoder': {
    slug: 'base64-encoder',
    title: 'Base64 Encoder & Decoder - Encode/Decode Text Online',
    description: 'Encode and decode text using Base64 instantly. Secure text encoding tool.',
    keywords: ['base64 encoder', 'base64 decoder', 'encode base64', 'decode base64', 'base64 encoding', 'text encoder decoder'],
    breadcrumbLabel: 'Base64 Encoder',
    alternateUrls: ['/tools/free-base64-encoder-decoder', '/tools/base64-encoding-tool', '/tools/online-base64-converter'],
  },
  'html-minifier': {
    slug: 'html-minifier',
    title: 'HTML Minifier - Minify HTML Code Online',
    description: 'Compress and minify HTML code instantly. Reduce file size for faster web performance.',
    keywords: ['html minifier', 'minify html', 'compress html', 'html compressor', 'html optimizer', 'code minifier'],
    breadcrumbLabel: 'HTML Minifier',
    alternateUrls: ['/tools/free-html-minifier', '/tools/html-compressor-tool', '/tools/minify-html-online'],
  },
  'css-formatter': {
    slug: 'css-formatter',
    title: 'CSS Formatter & Beautifier - Format CSS Code Online',
    description: 'Format and beautify CSS code instantly. Make your stylesheet readable and organized.',
    keywords: ['css formatter', 'css beautifier', 'format css', 'css beautifier online', 'style formatter', 'css code formatter'],
    breadcrumbLabel: 'CSS Formatter',
    alternateUrls: ['/tools/free-css-formatter', '/tools/css-beautifier-tool', '/tools/format-css-online'],
  },
  'javascript-minifier': {
    slug: 'javascript-minifier',
    title: 'JavaScript Minifier - Minify JS Code Online',
    description: 'Compress and minify JavaScript code instantly. Reduce file size for better performance.',
    keywords: ['javascript minifier', 'minify js', 'js compressor', 'javascript compressor', 'code minifier', 'minify javascript'],
    breadcrumbLabel: 'JavaScript Minifier',
    alternateUrls: ['/tools/free-javascript-minifier', '/tools/js-compressor-tool', '/tools/minify-javascript-online'],
  },
};

export function getToolSEOMetadata(slug: string): ToolSEOMetadata | null {
  return SEO_TOOL_METADATA[slug] || null;
}

export function getAllToolSlugs(): string[] {
  return Object.keys(SEO_TOOL_METADATA);
}
