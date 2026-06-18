export interface Tool {
  name: string;
  slug: string;
  desc: string;
  isLive: boolean;
  badge?: string;
  keyword?: string;
}

export interface Category {
  name: string;
  slug: string;
  desc: string;
  color: string;
  bg: string;
  count: string;
  tools: Tool[];
}

export const categories: Category[] = [
  {
    name: 'Image Tools',
    slug: 'image-tools',
    desc: 'Compress, resize, convert & enhance images online free. Best free image tools for everyone.',
    color: '#3b82f6',
    bg: '#dbeafe',
    count: '14',
    tools: [
      { name: 'Image Background Remover', slug: 'image-background-remover', desc: 'Remove image background instantly with AI. 100% free, no signup needed.', isLive: true, badge: 'LIVE', keyword: 'remove background from image free online' },
      { name: 'Image Compressor', slug: 'image-compressor', desc: 'Compress images online free. Reduce image file size up to 90% without quality loss.', isLive: true, badge: 'LIVE', keyword: 'image compressor online free' },
      { name: 'Image Resizer', slug: 'image-resizer', desc: 'Resize images to any dimension online free. Set exact pixel width & height.', isLive: true, badge: 'LIVE', keyword: 'resize image online free' },
      { name: 'JPG to PNG Converter', slug: 'jpg-to-png', desc: 'Convert JPG to PNG online free. Lossless quality with transparency support.', isLive: true, badge: 'LIVE', keyword: 'jpg to png converter free online' },
      { name: 'PNG to JPG Converter', slug: 'png-to-jpg', desc: 'Convert PNG to JPG online free. Smaller file size for web & email sharing.', isLive: true, badge: 'LIVE', keyword: 'png to jpg converter free online' },
      { name: 'Image to PDF Converter', slug: 'image-to-pdf', desc: 'Convert JPG, PNG & WebP images to PDF online free. Professional quality output.', isLive: true, badge: 'LIVE', keyword: 'image to pdf converter free online' },
      { name: 'PDF to Image Converter', slug: 'pdf-to-image', desc: 'Convert PDF pages to high-quality JPG or PNG images online free.', isLive: true, badge: 'LIVE', keyword: 'pdf to jpg converter free online' },
      { name: 'Image Cropper', slug: 'image-cropper', desc: 'Crop images online free. Cut and resize photos to any size or aspect ratio.', isLive: true, badge: 'LIVE', keyword: 'crop image online free' },
      { name: 'AI Image Upscaler', slug: 'ai-image-upscaler', desc: 'Upscale and enhance images with AI. Increase resolution up to 4x free.', isLive: true, badge: 'LIVE', keyword: 'ai image upscaler free online' },
      { name: 'HEIC to JPG Converter', slug: 'heic-to-jpg', desc: 'Convert iPhone HEIC photos to JPG online free. No software installation needed.', isLive: true, badge: 'LIVE', keyword: 'heic to jpg converter free online' },
      { name: 'WebP Converter', slug: 'webp-converter', desc: 'Convert WebP to JPG, PNG and vice versa online free. Better web performance.', isLive: true, badge: 'LIVE', keyword: 'webp converter free online' },
      { name: 'AI Image Generator', slug: 'ai-image-generator', desc: 'Generate stunning images from text prompts free. Powered by FLUX.1-schnell AI. No signup, no watermark.', isLive: true, badge: 'NEW', keyword: 'ai image generator free online' },
      { name: 'AI Art Generator', slug: 'ai-art-generator', desc: 'Create AI art in 12 styles — oil painting, watercolor, anime & more. Free, no signup.', isLive: true, badge: 'NEW', keyword: 'ai art generator free online' },
      { name: 'AI Photo Enhancer', slug: 'ai-photo-enhancer', desc: 'Enhance photo quality with AI. Sharpen, denoise & upscale 2x free. No signup, no watermark.', isLive: true, badge: 'NEW', keyword: 'ai photo enhancer free online' },
    ],
  },
  {
    name: 'SEO Tools',
    slug: 'seo-tools',
    desc: 'Free SEO tools for website analysis, keyword research & ranking. Boost your Google ranking now!',
    color: '#ec4899',
    bg: '#fce7f3',
    count: '12',
    tools: [
      { name: 'Meta Tag Analyzer', slug: 'meta-tag-analyzer', desc: 'Analyze meta title, description, keywords & tags. Check SEO score free.', isLive: true, badge: 'LIVE', keyword: 'free meta tag analyzer online' },
      { name: 'Google SERP Preview', slug: 'serp-preview', desc: 'Preview how your website appears in Google search results. Optimize CTR.', isLive: true, badge: 'LIVE', keyword: 'google serp preview tool' },
      { name: 'Keyword Density Checker', slug: 'keyword-density-checker', desc: 'Check keyword density in your content. Analyze SEO optimization.', isLive: true, badge: 'LIVE', keyword: 'keyword density checker free' },
      { name: 'Robots.txt Generator', slug: 'robots-txt-generator', desc: 'Generate robots.txt file for your website. Control search engine crawling.', isLive: true, badge: 'LIVE', keyword: 'generate robots.txt free' },
      { name: 'XML Sitemap Generator', slug: 'generate-sitemap-online', desc: 'Create XML sitemap for your website. Submit to Google Search Console.', isLive: true, badge: 'LIVE', keyword: 'generate sitemap online free' },
      { name: 'H1 Tag Analyzer', slug: 'h1-tag-analyzer', desc: 'Identify & fix missing or duplicate H1 tags. Optimize heading structure for SEO.', isLive: true, badge: 'NEW', keyword: 'h1 tag analyzer free online' },
      { name: 'Internal Link Analyzer', slug: 'internal-link-analyzer', desc: 'Check internal linking structure. Find broken links and improve site navigation.', isLive: true, badge: 'NEW', keyword: 'internal link analyzer free seo' },
      { name: 'Backlink Checker', slug: 'backlink-checker', desc: 'Check backlinks to any website. Analyze domain authority & link profile.', isLive: false, keyword: 'free backlink checker online' },
      { name: 'Website Speed Test', slug: 'page-speed-test', desc: 'Test website loading speed & performance. Get Core Web Vitals score.', isLive: false, keyword: 'website speed test free' },
      { name: 'SSL Certificate Checker', slug: 'ssl-checker', desc: 'Check SSL certificate status. Verify HTTPS is working properly.', isLive: false, keyword: 'ssl certificate checker free' },
      { name: 'Canonical URL Checker', slug: 'canonical-url-checker', desc: 'Find canonical URL issues. Fix duplicate content problems.', isLive: true, badge: 'LIVE', keyword: 'canonical url checker free' },
      { name: 'Schema Markup Generator', slug: 'schema-generator', desc: 'Generate JSON-LD schema markup. Get rich snippets in Google.', isLive: true, badge: 'LIVE', keyword: 'generate schema markup free' },
    ],
  },
  {
    name: 'PDF Tools',
    slug: 'pdf-tools',
    desc: 'Convert, merge, split, compress & edit PDF files online free. No installation needed.',
    color: '#8b5cf6',
    bg: '#ede9fe',
    count: '11',
    tools: [
      { name: 'PDF to Word Converter',  slug: 'pdf-to-word-converter',  desc: 'Convert PDF files to editable Word documents in seconds. 100% free, secure & easy to use.',    isLive: true, badge: 'LIVE', keyword: 'convert pdf to word free online' },
      { name: 'PDF Compressor',         slug: 'pdf-compressor',         desc: 'Compress PDF file size online free. Reduce PDF without losing quality. No signup required.',  isLive: true, badge: 'LIVE', keyword: 'compress pdf file size free' },
      { name: 'Merge PDF',              slug: 'merge-pdf',              desc: 'Merge multiple PDF files into one. Combine PDF pages online free. No signup needed.',          isLive: true, badge: 'LIVE', keyword: 'merge pdf files free online' },
      { name: 'Split PDF',              slug: 'split-pdf',              desc: 'Split PDF into separate pages. Extract specific pages from PDF. 100% free online.',            isLive: true, badge: 'LIVE', keyword: 'split pdf pages free online' },
      { name: 'PDF to JPG Converter',   slug: 'pdf-to-jpg',             desc: 'Convert PDF pages to high-quality JPG images free. Download instantly. No signup.',            isLive: true, badge: 'LIVE', keyword: 'convert pdf to jpg free online' },
      { name: 'Word to PDF Converter',  slug: 'word-to-pdf',            desc: 'Convert Word DOCX files to PDF online free. No signup, no watermark, instant download.',      isLive: true, badge: 'LIVE', keyword: 'convert word to pdf free online' },
      { name: 'Unlock PDF',             slug: 'unlock-pdf',             desc: 'Remove password from PDF. Unlock protected PDF files free online. No signup required.',       isLive: true, badge: 'LIVE', keyword: 'remove password from pdf free' },
      { name: 'Rotate PDF',             slug: 'rotate-pdf',             desc: 'Rotate PDF pages online free. Rotate single or all pages 90° or 180°. Instant, no signup.',   isLive: true, badge: 'LIVE', keyword: 'rotate pdf pages free online' },
      { name: 'PDF to Excel Converter', slug: 'pdf-to-excel',           desc: 'Convert PDF to Excel spreadsheet free online. Extract tables from PDF. No signup needed.',    isLive: true, badge: 'LIVE', keyword: 'convert pdf to excel free online' },
      { name: 'Add Watermark to PDF',   slug: 'pdf-watermark',          desc: 'Add text or image watermark to PDF online free. Protect your PDF documents. No signup.',      isLive: true, badge: 'LIVE', keyword: 'add watermark to pdf free online' },
      { name: 'PDF Page Remover',       slug: 'pdf-page-remover',       desc: 'Delete specific pages from PDF online free. Remove unwanted pages instantly. No signup.',      isLive: true, badge: 'LIVE', keyword: 'delete pages from pdf free online' },
    ],
  },
  {
    name: 'Developer Tools',
    slug: 'developer-tools',
    desc: 'Free developer tools: JSON formatter, SQL beautifier, JWT decoder & more.',
    color: '#4f46e5',
    bg: '#e0e7ff',
    count: '11',
    tools: [
      { name: 'JSON Formatter',       slug: 'json-formatter',  desc: 'Format, validate & prettify JSON. Minify JSON also.',                    isLive: true, badge: 'LIVE', keyword: 'format json online free' },
      { name: 'SQL Formatter',        slug: 'sql-formatter',   desc: 'Beautify & format SQL queries. Improve readability.',                    isLive: true, badge: 'LIVE', keyword: 'sql formatter online free' },
      { name: 'URL Encoder/Decoder',  slug: 'url-encoder',     desc: 'Encode & decode URL strings. Handle special characters.',               isLive: true, badge: 'LIVE', keyword: 'url encode decode free' },
      { name: 'JWT Decoder',          slug: 'jwt-decoder',     desc: 'Decode JWT tokens. View payload & header JSON.',                         isLive: true, badge: 'LIVE', keyword: 'decode jwt token free' },
      { name: 'Regex Tester',         slug: 'regex-tester',    desc: 'Test regular expressions. Match & replace patterns.',                    isLive: true, badge: 'LIVE', keyword: 'test regex online free' },
      { name: 'UUID Generator',       slug: 'uuid-generator',  desc: 'Generate unique UUIDs. Version 1, 4 & 7 supported.',                    isLive: true, badge: 'LIVE', keyword: 'generate uuid free online' },
      { name: 'Hash Generator',       slug: 'hash-generator',  desc: 'Generate MD5, SHA-1, SHA-256 hashes. Verify file integrity.',           isLive: true, badge: 'LIVE', keyword: 'generate hash free online' },
      { name: 'CSS Formatter & Validator',  slug: 'css-formatter',      desc: 'Beautify & validate CSS code. Check syntax errors.',                           isLive: true, badge: 'LIVE', keyword: 'css formatter validator free' },
      { name: 'JavaScript Minifier',        slug: 'javascript-minifier', desc: 'Compress JavaScript files. Reduce code size for faster loading.',              isLive: true, badge: 'LIVE', keyword: 'javascript minifier free online' },
      { name: 'YAML Parser',                slug: 'yaml-parser',        desc: 'Validate & parse YAML files. Check syntax & structure.',                     isLive: true, badge: 'LIVE', keyword: 'yaml parser validator free' },
      { name: 'GraphQL Query Tester',       slug: 'graphql-tester',     desc: 'Test GraphQL queries & mutations. Get instant results with AI help.',        isLive: true, badge: 'LIVE', keyword: 'graphql query tester free' },
    ],
  },
  {
    name: 'Text Tools',
    slug: 'text-tools',
    desc: 'Free text tools: word counter, case converter, duplicate remover & more. Essential for writers.',
    color: '#10b981',
    bg: '#d1fae5',
    count: '11',
    tools: [
      { name: 'Word Counter',              slug: 'word-counter',          desc: 'Count words, characters, sentences & paragraphs. Check reading time.', isLive: true, badge: 'LIVE', keyword: 'word counter online free' },
      { name: 'Text Case Converter',       slug: 'text-case-converter',   desc: 'Convert text to uppercase, lowercase, title case, camelCase & more.', isLive: true, badge: 'LIVE', keyword: 'text case converter online free' },
      { name: 'Remove Duplicate Lines',    slug: 'remove-duplicates',     desc: 'Remove duplicate lines from text. Clean up content instantly.',        isLive: true, badge: 'LIVE', keyword: 'remove duplicate lines free' },
      { name: 'Sort Text Alphabetically',  slug: 'sort-text',             desc: 'Sort lines A-Z or Z-A. Ascending or descending order.',                isLive: true, badge: 'LIVE', keyword: 'sort text alphabetically free' },
      { name: 'Lorem Ipsum Generator',     slug: 'lorem-ipsum-generator', desc: 'Generate placeholder text. Perfect for design & development.',         isLive: true, badge: 'LIVE', keyword: 'lorem ipsum generator free' },
      { name: 'Text to Speech',            slug: 'text-to-speech',        desc: 'Convert text to natural speech. Multiple languages & voices.',          isLive: true, badge: 'LIVE', keyword: 'text to speech free online' },
      { name: 'Plagiarism Checker',        slug: 'plagiarism-checker',    desc: 'Detect duplicate content and repetitive text patterns. Check originality.', isLive: true, badge: 'NEW', keyword: 'plagiarism checker free online' },
      { name: 'Text Sentiment Analyzer',   slug: 'text-sentiment-analyzer', desc: 'Analyze emotional tone and sentiment. Detect positive, negative, neutral.', isLive: true, badge: 'NEW', keyword: 'sentiment analyzer text free' },
      { name: 'Readability Score Checker', slug: 'readability-score-checker', desc: 'Check readability score and content difficulty. Grade level analysis.', isLive: true, badge: 'NEW', keyword: 'readability checker free online' },
      { name: 'Text Encryption Tool',      slug: 'text-encryption-tool',  desc: 'Encrypt and decrypt text with Base64 and XOR cipher. Secure text.', isLive: true, badge: 'NEW', keyword: 'text encryption free online' },
      { name: 'Character Limit Checker',   slug: 'character-limit-checker', desc: 'Check character count and validate against platform limits.', isLive: true, badge: 'NEW', keyword: 'character counter free online' },
    ],
  },
  {
    name: 'Converter Tools',
    slug: 'converter-tools',
    desc: 'Free online converters for currency, units, timestamp & more. Convert anything instantly.',
    color: '#7c3aed',
    bg: '#f5f3ff',
    count: '6',
    tools: [
      { name: 'Unit Converter',          slug: 'unit-converter',    desc: 'Convert length, weight, temperature, volume & 1000+ units.',             isLive: true, badge: 'LIVE', keyword: 'unit converter online free' },
      { name: 'Currency Converter',      slug: 'currency-converter',desc: 'Convert currency with live exchange rates. 150+ currencies supported.',  isLive: true, badge: 'LIVE', keyword: 'currency converter free online' },
      { name: 'Timestamp Converter',     slug: 'timestamp-converter',desc: 'Convert Unix timestamp to date & time. Also vice versa.',               isLive: true, badge: 'LIVE', keyword: 'unix timestamp converter online' },
      { name: 'Binary to Text',          slug: 'binary-to-text',    desc: 'Convert binary code to text and vice versa. Decode binary strings.',     isLive: true,  badge: 'LIVE', keyword: 'binary to text converter free' },
      { name: 'Base64 Encoder/Decoder',  slug: 'base64-encoder',    desc: 'Encode & decode Base64 strings. Safe transmission for data.',            isLive: true,  badge: 'LIVE', keyword: 'base64 encode decode online' },
      { name: 'HTML to Markdown',        slug: 'html-to-markdown',  desc: 'Convert HTML code to Markdown format. Perfect for developers.',          isLive: true,  badge: 'LIVE', keyword: 'html to markdown converter free' },
    ],
  },
  {
    name: 'Color Tools',
    slug: 'color-tools',
    desc: 'Free color converters, pickers & contrast checker. Perfect for web designers.',
    color: '#f59e0b',
    bg: '#fef3c7',
    count: '5',
    tools: [
      { name: 'Hex to RGB Converter',      slug: 'hex-to-rgb',       desc: 'Convert Hex color codes to RGB, HSL values. Color picker included.',      isLive: true,  badge: 'LIVE', keyword: 'hex to rgb converter free' },
      { name: 'RGB to Hex Converter',      slug: 'rgb-to-hex',       desc: 'Convert RGB values to Hex color codes with sliders. Get HSL too.',         isLive: true,  badge: 'LIVE', keyword: 'rgb to hex converter free' },
      { name: 'Color Picker',              slug: 'color-picker',     desc: 'Pick any color from screen. Get hex, rgb, hsl values.',                    isLive: true, badge: 'LIVE', keyword: 'online color picker free' },
      { name: 'Color Contrast Checker',    slug: 'contrast-checker', desc: 'Check color contrast ratio. Meet WCAG accessibility standards.',           isLive: true, badge: 'LIVE', keyword: 'color contrast checker free' },
      { name: 'Color Palette Generator',   slug: 'palette-generator',desc: 'Generate beautiful color palettes. Get complementary colors.',             isLive: false, keyword: 'generate color palette free' },
    ],
  },
  {
    name: 'Video Tools',
    slug: 'video-tools',
    desc: 'Compress, convert, trim, download & edit videos online free. No software needed.',
    color: '#06b6d4',
    bg: '#cffafe',
    count: '5',
    tools: [
      { name: 'YouTube Video Downloader', slug: 'youtube-downloader',     desc: 'Download YouTube videos in HD (1080p, 720p) as MP4. Free, fast, no signup.',      isLive: true, badge: 'NEW', keyword: 'download youtube videos free online' },
      { name: 'Video Compressor',       slug: 'video-compressor',   desc: 'Compress video file size. Reduce quality for smaller size.',               isLive: false, keyword: 'compress video online free' },
      { name: 'Video to GIF Converter', slug: 'video-to-gif',       desc: 'Convert video to animated GIF. Trim & set frame rate.',                    isLive: false, keyword: 'convert video to gif free' },
      { name: 'Video Trimmer',          slug: 'video-trimmer',      desc: 'Trim video to desired length. Cut start & end points.',                    isLive: false, keyword: 'trim video online free' },
      { name: 'Add Watermark to Video', slug: 'add-watermark-video',desc: 'Add text or image watermark to videos. Batch processing.',                 isLive: false, keyword: 'add watermark to video free' },
    ],
  },
  {
    name: 'Audio Tools',
    slug: 'audio-tools',
    desc: 'Convert, trim & enhance audio files online free. MP3, WAV, AAC & more.',
    color: '#ec4899',
    bg: '#fce7f3',
    count: '3',
    tools: [
      { name: 'Audio Trimmer',   slug: 'audio-trimmer',   desc: 'Trim audio files. Cut unwanted parts from start or end.',                            isLive: false, keyword: 'trim audio online free' },
      { name: 'Audio Converter', slug: 'audio-converter', desc: 'Convert audio between MP3, WAV, AAC, OGG, FLAC formats.',                           isLive: false, keyword: 'convert audio format free online' },
      { name: 'Volume Booster',  slug: 'volume-booster',  desc: 'Increase audio volume. Boost quiet audio files.',                                   isLive: false, keyword: 'increase audio volume free' },
    ],
  },
  {
    name: 'Web Tools',
    slug: 'web-tools',
    desc: 'Free web analysis tools: IP lookup, DNS check, HTTP status & more.',
    color: '#3b82f6',
    bg: '#dbeafe',
    count: '4',
    tools: [
      { name: 'What is My IP',       slug: 'what-is-my-ip',       desc: 'Check your public IP address. View city, country, ISP & timezone.',         isLive: true,  badge: 'LIVE', keyword: 'check my ip address free' },
      { name: 'DNS Lookup',          slug: 'dns-lookup',          desc: 'Check DNS records. View A, MX, CNAME, TXT records.',                        isLive: false, keyword: 'dns lookup free online' },
      { name: 'HTTP Status Checker', slug: 'http-status-checker', desc: 'Check HTTP status codes. 200, 301, 404, 500 & more.',                       isLive: false, keyword: 'check http status code free' },
      { name: 'SSL Certificate Info',slug: 'ssl-certificate-info',desc: 'View SSL certificate details. Expiry, issuer, encryption.',                  isLive: false, keyword: 'ssl certificate checker free' },
    ],
  },
  {
    name: 'Random Tools',
    slug: 'random-tools',
    desc: 'Free random generators: numbers, passwords, coin flip, name picker & more.',
    color: '#10b981',
    bg: '#d1fae5',
    count: '4',
    tools: [
      { name: 'Random Number Generator', slug: 'random-number-generator', desc: 'Generate random numbers. Set min, max & quantity.',                  isLive: true,  badge: 'LIVE', keyword: 'random number generator free' },
      { name: 'Password Generator',      slug: 'password-generator',      desc: 'Generate strong random passwords. Custom length & complexity.',      isLive: true,  badge: 'LIVE', keyword: 'generate strong password free' },
      { name: 'Coin Flip',               slug: 'coin-flip',               desc: 'Flip a coin. Heads or tails. Make decisions easily.',                isLive: true, badge: 'LIVE', keyword: 'flip coin online free' },
      { name: 'Random Name Picker',      slug: 'random-name-picker',      desc: 'Pick random names from a list. Perfect for contests.',               isLive: true, badge: 'LIVE', keyword: 'random name selector free' },
    ],
  },
  {
    name: 'Date & Time Tools',
    slug: 'date-time-tools',
    desc: 'Free date & time calculators: timestamp, timezone, days between dates & more.',
    color: '#ef4444',
    bg: '#fee2e2',
    count: '4',
    tools: [
      { name: 'Unix Timestamp Converter', slug: 'unix-timestamp-converter', desc: 'Convert Unix timestamp to human date. Also reverse. Live current time.',  isLive: true,  badge: 'LIVE', keyword: 'unix timestamp converter free' },
      { name: 'Time Zone Converter',      slug: 'timezone-converter',       desc: 'Convert time between different time zones. World clock.',                  isLive: false, keyword: 'time zone converter free online' },
      { name: 'Date Calculator',          slug: 'date-calculator',          desc: 'Calculate days between two dates. Add or subtract days.',                  isLive: false, keyword: 'days between dates calculator' },
      { name: 'AI Meeting Time Zone Finder', slug: 'meeting-timezone-finder', desc: 'Find best meeting time across time zones with AI. Schedule global team meetings instantly.', isLive: true, badge: 'NEW', keyword: 'meeting time zone finder ai' },
    ],
  },
  {
    name: 'File Tools',
    slug: 'file-tools',
    desc: 'Split, merge, compress & manage files online. Handle any file type.',
    color: '#f59e0b',
    bg: '#fef3c7',
    count: '4',
    tools: [
      { name: 'File Compressor',    slug: 'file-compressor',   desc: 'Compress files to ZIP format. Reduce upload size.',                            isLive: false, keyword: 'compress files to zip free' },
      { name: 'File Splitter',      slug: 'file-splitter',     desc: 'Split large files into smaller parts. Merge later.',                          isLive: false, keyword: 'split large file free online' },
      { name: 'File Merger',        slug: 'file-merger',       desc: 'Merge multiple files. Combine documents easily.',                             isLive: false, keyword: 'merge files free online' },
      { name: 'Archive Extractor',  slug: 'archive-extractor', desc: 'Extract ZIP, RAR, 7Z files online. No installation.',                        isLive: false, keyword: 'extract zip file free online' },
    ],
  },
  {
    name: 'AI Writer Tools',
    slug: 'ai-writer-tools',
    desc: 'AI-powered writing tools: content generator, rewriter, summarizer & more.',
    color: '#ef4444',
    bg: '#fee2e2',
    count: '5',
    tools: [
      { name: 'AI Content Generator', slug: 'ai-content-generator', desc: 'Generate articles, blogs, product descriptions with AI.',                isLive: false, keyword: 'ai content generator free' },
      { name: 'AI Article Rewriter',  slug: 'ai-rewriter',          desc: 'Rewrite content to avoid plagiarism. Improve quality.',                  isLive: false, keyword: 'ai article rewriter free' },
      { name: 'AI Summarizer',        slug: 'ai-summarizer',        desc: 'Summarize long articles into brief key points.',                         isLive: false, keyword: 'ai summarizer free online' },
      { name: 'Grammar Checker',      slug: 'grammar-checker',      desc: 'Check grammar & spelling mistakes. Improve writing.',                    isLive: false, keyword: 'grammar checker free online' },
      { name: 'Blog Post Ideas',      slug: 'blog-ideas-generator', desc: 'Generate creative blog post ideas & titles.',                            isLive: false, keyword: 'blog ideas generator free' },
    ],
  },
  {
    name: 'Excel Tools',
    slug: 'excel-tools',
    desc: 'Free Excel tools: converter, formula builder, data cleaner & more.',
    color: '#16a34a',
    bg: '#dcfce7',
    count: '4',
    tools: [
      { name: 'Excel to JSON Converter', slug: 'excel-to-json',         desc: 'Convert Excel files to JSON format. Download instantly.',            isLive: true, badge: 'LIVE', keyword: 'convert excel to json free' },
      { name: 'CSV to Excel Converter',  slug: 'csv-excel-converter',          desc: 'Convert CSV to XLSX. Batch processing supported.',                   isLive: true, badge: 'LIVE', keyword: 'convert csv to excel free' },
      { name: 'Excel Formula Builder',   slug: 'excel-formula-builder', desc: 'Build Excel formulas easily. No coding needed.',                     isLive: true, badge: 'LIVE', keyword: 'excel formula builder free' },
      { name: 'Remove Empty Rows',       slug: 'remove-empty-rows',     desc: 'Clean Excel data by removing empty rows & columns.',                 isLive: true, badge: 'LIVE', keyword: 'remove empty rows excel free' },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
