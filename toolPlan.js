// Plan for 36 new tools to reach 239 live tools

const toolPlan = [
  // Batch 1 (Image, Text, SEO, Developer)
  { slug: 'blur-image', name: 'Blur Image', category: 'image-tools', desc: 'Blur or pixelate images for privacy. Adjust blur intensity.' },
  { slug: 'image-straightener', name: 'Image Straightener', category: 'image-tools', desc: 'Straighten tilted or skewed photos automatically.' },
  { slug: 'text-summarizer-pro', name: 'Text Summarizer Pro', category: 'text-tools', desc: 'Summarize text with adjustable compression ratio.' },
  { slug: 'grammar-checker-pro', name: 'Grammar Checker Pro', category: 'text-tools', desc: 'Advanced grammar and style checking with suggestions.' },
  { slug: 'schema-validator', name: 'Schema Validator', category: 'seo-tools', desc: 'Validate JSON-LD schema markup for SEO.' },
  { slug: 'meta-tags-extractor', name: 'Meta Tags Extractor', category: 'seo-tools', desc: 'Extract all meta tags from any webpage.' },
  { slug: 'markdown-to-html', name: 'Markdown to HTML', category: 'developer-tools', desc: 'Convert markdown to HTML code instantly.' },
  { slug: 'html-minifier', name: 'HTML Minifier', category: 'developer-tools', desc: 'Minify HTML to reduce file size.' },
  { slug: 'number-base-converter', name: 'Number Base Converter', category: 'converter-tools', desc: 'Convert between decimal, binary, octal, hex.' },
  { slug: 'color-shades-generator', name: 'Color Shades Generator', category: 'color-tools', desc: 'Generate color shades and tints from base color.' },

  // Batch 2 (Audio, Video, Text, Developer, Converter)
  { slug: 'audio-splitter', name: 'Audio Splitter', category: 'audio-tools', desc: 'Split audio files into multiple parts by time.' },
  { slug: 'audio-fade-effects', name: 'Audio Fade In/Out', category: 'audio-tools', desc: 'Add fade in and fade out effects to audio.' },
  { slug: 'video-aspect-ratio-converter', name: 'Video Aspect Ratio Converter', category: 'video-tools', desc: 'Change video dimensions and aspect ratio.' },
  { slug: 'video-metadata-extractor', name: 'Video Metadata Extractor', category: 'video-tools', desc: 'Extract video properties, duration, codec info.' },
  { slug: 'reading-time-estimator', name: 'Reading Time Estimator', category: 'text-tools', desc: 'Calculate estimated reading time for content.' },
  { slug: 'text-analytics-tool', name: 'Text Analytics Tool', category: 'text-tools', desc: 'Analyze text for word frequency and statistics.' },
  { slug: 'markdown-to-json', name: 'Markdown to JSON', category: 'converter-tools', desc: 'Convert markdown content to JSON format.' },
  { slug: 'angle-unit-converter', name: 'Angle Unit Converter', category: 'converter-tools', desc: 'Convert between degrees, radians, gradians.' },
  { slug: 'color-space-converter', name: 'Color Space Converter', category: 'color-tools', desc: 'Convert colors between RGB, HSL, HSV, CMYK.' },
  { slug: 'file-metadata-extractor', name: 'File Metadata Extractor', category: 'file-tools', desc: 'Extract metadata from uploaded files.' },

  // Batch 3 (File, PDF, Random, Web, Image)
  { slug: 'base64-file-encoder', name: 'Base64 File Encoder', category: 'file-tools', desc: 'Encode files to base64 or decode base64 data.' },
  { slug: 'pdf-metadata-editor', name: 'PDF Metadata Editor', category: 'pdf-tools', desc: 'View and edit PDF document properties.' },
  { slug: 'random-date-generator', name: 'Random Date Generator', category: 'random-tools', desc: 'Generate random dates within a range.' },
  { slug: 'qr-code-reader', name: 'QR Code Reader', category: 'web-tools', desc: 'Scan and decode QR codes from images.' },
  { slug: 'barcode-reader', name: 'Barcode Reader', category: 'web-tools', desc: 'Scan and decode various barcode formats.' },
  { slug: 'image-info-extractor', name: 'Image Info Extractor', category: 'image-tools', desc: 'Extract EXIF and image metadata.' },
  { slug: 'audio-info-extractor', name: 'Audio Info Extractor', category: 'audio-tools', desc: 'Extract audio file properties and metadata.' },
  { slug: 'url-metadata-extractor', name: 'URL Metadata Extractor', category: 'seo-tools', desc: 'Extract metadata from any URL.' },
  { slug: 'page-title-extractor', name: 'Page Title Extractor', category: 'seo-tools', desc: 'Extract page titles from URLs.' },
  { slug: 'link-extractor', name: 'Link Extractor', category: 'web-tools', desc: 'Extract all links from text or HTML.' },

  // Batch 4 (Developer, Converter, Text, File, Excel)
  { slug: 'json-path-extractor', name: 'JSON Path Extractor', category: 'developer-tools', desc: 'Extract values from JSON using JSONPath.' },
  { slug: 'xml-to-json', name: 'XML to JSON Converter', category: 'converter-tools', desc: 'Convert XML data to JSON format.' },
  { slug: 'ascii-text-converter', name: 'ASCII Text Converter', category: 'text-tools', desc: 'Convert text to ASCII art and codes.' },
  { slug: 'text-diff-checker', name: 'Text Diff Checker', category: 'text-tools', desc: 'Compare two texts and show differences.' },
  { slug: 'file-size-converter', name: 'File Size Converter', category: 'converter-tools', desc: 'Convert between different file size units.' },
  { slug: 'color-palette-extractor', name: 'Color Palette Extractor', category: 'color-tools', desc: 'Extract dominant color palette from images.' },
];

console.log(`Total tools planned: ${toolPlan.length}`);
console.log('Batch 1 (1-10):', toolPlan.slice(0, 10).map(t => t.slug).join(', '));
console.log('Batch 2 (11-20):', toolPlan.slice(10, 20).map(t => t.slug).join(', '));
console.log('Batch 3 (21-30):', toolPlan.slice(20, 30).map(t => t.slug).join(', '));
console.log('Batch 4 (31-36):', toolPlan.slice(30, 36).map(t => t.slug).join(', '));
