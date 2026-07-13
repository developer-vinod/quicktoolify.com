/**
 * blog-topics.ts
 * 
 * Master topic database extracted from FAQ PDFs + curated viral titles.
 * Each topic has:
 * - primary keyword (high search volume)
 * - tool slug (for internal linking)
 * - cluster (for related post linking)
 * - titles (from PDF research — real user questions from Reddit/Google)
 * - peak posting time (when this audience is most active)
 */

export interface BlogTopic {
  keyword: string          // Primary SEO keyword
  toolSlug: string         // /tools/<slug> for CTA linking
  cluster: string          // Topic cluster for internal linking
  category: string         // Blog category
  peakHour: number         // UTC hour for best engagement (0-23)
  titles: string[]         // Viral title options from PDF research
  relatedSlugs: string[]   // Other tool pages to link to in content
}

// ─── 17 High-Traffic Clusters from PDF Research ──────────────────────────────

export const BLOG_TOPICS: BlogTopic[] = [
  // ── PDF Tools Cluster ────────────────────────────────────────────────────
  {
    keyword: 'compress pdf online free',
    toolSlug: 'pdf-compressor',
    cluster: 'pdf-tools',
    category: 'PDF Tools',
    peakHour: 9, // 9 AM UTC = 2:30 PM IST — office hour searches
    relatedSlugs: ['pdf-editor', 'merge-pdf', 'pdf-to-word-converter', 'pdf-splitter'],
    titles: [
      'How to Compress a PDF Without Losing Quality — Free Guide 2026',
      'Best Free PDF Compressor Tools Online (No Signup, No Watermark)',
      'Compress PDF for Free: Reduce Size by 90% Without Quality Loss',
      'How to Reduce PDF File Size Quickly for Email — Complete Guide',
      'Free PDF Compressor vs ilovepdf: Which is Actually Better?',
      'How to Compress a 100MB PDF to Under 5MB for Free',
      'Compress PDF Without Sending to Server — Browser-Based Privacy Guide',
      'How to Batch Compress 100 PDFs at Once — Free Bulk Tool',
    ],
  },
  {
    keyword: 'merge pdf online free',
    toolSlug: 'merge-pdf',
    cluster: 'pdf-tools',
    category: 'PDF Tools',
    peakHour: 10,
    relatedSlugs: ['pdf-splitter', 'pdf-compressor', 'pdf-editor', 'pdf-to-word-converter'],
    titles: [
      'How to Merge PDF Files for Free — No Signup, No Watermark 2026',
      'Best Free PDF Merger That Actually Works in Your Browser',
      'Merge Multiple PDFs Into One File Online (Free — No Limit)',
      'How to Combine PDF Files Without Installing Software',
      'Free PDF Merge Tools: Which Ones Are Safe? Complete Review',
      'How to Merge PDFs on Mac Without Paid Software — 2026 Guide',
      'Rearrange and Merge PDF Pages Free Online — Step by Step',
    ],
  },
  {
    keyword: 'edit pdf free no sign up',
    toolSlug: 'pdf-editor',
    cluster: 'pdf-tools',
    category: 'PDF Tools',
    peakHour: 11,
    relatedSlugs: ['pdf-compressor', 'sign-pdf', 'pdf-to-word-converter', 'merge-pdf'],
    titles: [
      'How to Edit a PDF for Free Without Signing Up — 2026 Guide',
      'Best Free PDF Editor That Actually Works (No Account Needed)',
      'Edit PDF Online Free: Add Text, Images, Signatures Without Adobe',
      'How to Fill Out PDF Forms Online for Free — No Download',
      'Free PDF Editor Without Watermarks — Does It Exist? Yes!',
      'Edit PDF Directly in Your Browser — 100% Free, No Signup',
      'How to Delete Pages from a PDF Free — Quick 30-Second Method',
    ],
  },
  {
    keyword: 'pdf to word converter free',
    toolSlug: 'pdf-to-word-converter',
    cluster: 'pdf-tools',
    category: 'PDF Tools',
    peakHour: 9,
    relatedSlugs: ['pdf-editor', 'pdf-compressor', 'pdf-to-image', 'pdf-to-excel'],
    titles: [
      'Free PDF to Word Converter — Convert Without Losing Formatting',
      'Best Free PDF to Word Converter Tools Compared 2026',
      'How to Convert PDF to Editable Word Document Free Online',
      'Is It Safe to Use Free PDF to Word Converters? Full Analysis',
      'Convert Scanned PDF to Editable Word File Free — OCR Guide',
      'PDF to Word Free: Why Does Formatting Break and How to Fix It',
    ],
  },
  {
    keyword: 'pdf to excel free',
    toolSlug: 'pdf-to-excel',
    cluster: 'pdf-tools',
    category: 'PDF Tools',
    peakHour: 10,
    relatedSlugs: ['pdf-to-word-converter', 'pdf-editor', 'pdf-compressor', 'json-to-csv'],
    titles: [
      'How to Convert PDF to Excel for Free — No Signup Required',
      'Best Free PDF to Excel Converter: Extract Tables in 1 Click',
      'Convert PDF Bank Statements to Excel Free — Complete Guide',
      'How to Extract Data from PDF Tables to Excel Automatically',
      'Free PDF to Excel: Which Tools Actually Preserve Table Format?',
    ],
  },
  {
    keyword: 'jpg to pdf converter',
    toolSlug: 'image-to-pdf',
    cluster: 'pdf-tools',
    category: 'PDF Tools',
    peakHour: 8,
    relatedSlugs: ['pdf-compressor', 'image-compressor', 'image-converter', 'merge-pdf'],
    titles: [
      'How to Convert JPG to PDF Free — Best Online Tools 2026',
      'Convert Multiple JPG Images to One PDF File Online Free',
      'Best JPG to PDF Converter Without Watermark (No Signup)',
      'How to Maintain Image Quality When Converting JPG to PDF',
      'Convert JPG to PDF on iPhone, Android, Mac, Windows — All Methods',
      'Batch Convert 100+ JPG Images to PDF at Once — Free Tool',
    ],
  },

  // ── Image Tools Cluster ───────────────────────────────────────────────────
  {
    keyword: 'image compressor free',
    toolSlug: 'image-compressor',
    cluster: 'image-tools',
    category: 'Image Tools',
    peakHour: 8, // Early morning — content creators start their day
    relatedSlugs: ['image-converter', 'image-background-remover', 'image-resizer', 'bulk-image-resizer'],
    titles: [
      'How to Compress Images Without Losing Quality — Free Guide 2026',
      'Best Free Image Compressor Tools That Actually Work (vs TinyPNG)',
      'Compress JPEG Images for Free — Reduce Size by 80% Instantly',
      'How to Speed Up Your Website by Compressing Images — SEO Guide',
      'Bulk Compress 100 Images at Once Free — No Software Needed',
      'Free Image Compressor for Shopify, WordPress, Instagram 2026',
      'JPEG vs PNG vs WebP: Which Compresses Better? Full Comparison',
      'How to Compress Images for Email Without Quality Loss',
    ],
  },
  {
    keyword: 'remove background free',
    toolSlug: 'image-background-remover',
    cluster: 'image-tools',
    category: 'Image Tools',
    peakHour: 7, // Early — ecommerce sellers prep product images
    relatedSlugs: ['image-compressor', 'image-editor', 'ai-image-generator', 'image-converter'],
    titles: [
      'How to Remove Background from Photos Free — No Photoshop Needed',
      'Best Free Background Remover vs Remove.bg — Which Wins? 2026',
      'Remove Background from 100 Product Photos Free Online — Bulk Tool',
      'Free Background Remover Without Watermark — Complete Guide',
      'How to Remove White Background from Image Free Online',
      'Best AI Background Remover for E-commerce Sellers — 2026 Review',
      'Remove Background on iPhone for Free — Step by Step Guide',
    ],
  },
  {
    keyword: 'ai image generator free',
    toolSlug: 'ai-image-generator',
    cluster: 'image-tools',
    category: 'AI Tools',
    peakHour: 14, // Afternoon — creative work hours
    relatedSlugs: ['image-background-remover', 'image-compressor', 'image-editor', 'image-upscaler'],
    titles: [
      'Best Free AI Image Generator in 2026 — No Signup, No Watermark',
      'Free AI Image Generator vs Midjourney: What\'s the Real Difference?',
      'How to Generate Professional Images Free with AI — Beginner Guide',
      'Free AI Image Generator That Doesn\'t Require Sign-Up — Top 5',
      'Can You Use Free AI Images Commercially? License Guide 2026',
      'Best Free AI Headshot Generator for LinkedIn — No Photoshoot Needed',
      'How to Make Social Media Content with Free AI Tools — Complete Guide',
    ],
  },

  // ── SEO Tools Cluster ─────────────────────────────────────────────────────
  {
    keyword: 'backlink checker free',
    toolSlug: 'backlinks-checker',
    cluster: 'seo-tools',
    category: 'SEO Tools',
    peakHour: 10, // Mid-morning — SEO professionals at work
    relatedSlugs: ['seo-analyzer', 'website-traffic-checker', 'meta-tag-generator', 'keyword-density-checker'],
    titles: [
      'Best Free Backlink Checker Tools That Actually Work — 2026 Review',
      'How to Check Your Website Backlinks for Free (No Ahrefs Needed)',
      'Free Backlink Checker vs Ahrefs vs SEMrush — Which is Best?',
      'How to Identify Bad Backlinks That Are Killing Your Rankings',
      'How to Get Free Backlinks Without Paying an SEO Agency',
      'Why Your Competitor Has 10x More Backlinks — How to Close the Gap',
      'How to Audit Your Entire Backlink Profile for Problems Free',
    ],
  },
  {
    keyword: 'website traffic checker free',
    toolSlug: 'website-traffic-checker',
    cluster: 'seo-tools',
    category: 'SEO Tools',
    peakHour: 11,
    relatedSlugs: ['backlinks-checker', 'seo-analyzer', 'meta-tag-generator', 'keyword-density-checker'],
    titles: [
      'How to Check Any Website\'s Traffic for Free — No Paid Tools',
      'Best Free Website Traffic Checker Tools Compared 2026',
      'How to Check Competitor\'s Website Traffic Without Them Knowing',
      'Free vs Paid Traffic Checkers: Which Data is More Accurate?',
      'Why Do Different Traffic Checkers Show Different Numbers?',
      'Is Semrush or Similarweb Better for Free Traffic Analysis?',
    ],
  },

  // ── Video Tools Cluster ───────────────────────────────────────────────────
  {
    keyword: 'video editor no watermark',
    toolSlug: 'video-editor',
    cluster: 'video-tools',
    category: 'Video Tools',
    peakHour: 13, // After lunch — content creators editing
    relatedSlugs: ['video-compressor', 'video-to-mp3', 'mp3-cutter-trimmer-online', 'video-trimmer'],
    titles: [
      'Best Free Video Editor Without Watermark 2026 — Top 7 Tools',
      'Free Video Editing Software That Doesn\'t Add Watermarks',
      'Can I Use CapCut Without Watermark? Free Alternatives Compared',
      'Best Mobile Video Editor Without Watermark for iOS & Android',
      'DaVinci Resolve vs QuickToolify: Which Free Video Editor is Better?',
      'How to Remove Watermark From Video Editor Apps — Legal Ways',
      'Best Free Video Editor for YouTube With No Watermark 2026',
    ],
  },

  // ── Audio Tools Cluster ───────────────────────────────────────────────────
  {
    keyword: 'speech to text free',
    toolSlug: 'audio-to-text',
    cluster: 'audio-tools',
    category: 'Audio Tools',
    peakHour: 12, // Midday — transcription for meetings/lectures
    relatedSlugs: ['mp3-cutter-trimmer-online', 'audio-converter', 'noise-remover', 'podcast-editor'],
    titles: [
      'Best Free Speech to Text Tools That Actually Work — 2026',
      'How to Convert Audio to Text Free Without Time Limits',
      'Free Transcription Software: What\'s the Catch? Honest Review',
      'Speech to Text Free vs Otter.ai vs Rev — Accuracy Compared',
      'How to Transcribe Meetings for Free — Complete Guide 2026',
      'Best Free Audio Transcription for Podcasters — No Credit Card',
    ],
  },

  // ── Productivity/Students Cluster ─────────────────────────────────────────
  {
    keyword: 'online tools for students',
    toolSlug: 'word-counter',
    cluster: 'productivity',
    category: 'Productivity',
    peakHour: 15, // Afternoon — students after college
    relatedSlugs: ['grammar-checker', 'text-summarizer', 'plagiarism-checker', 'pdf-to-word-converter'],
    titles: [
      'Best Free Online Tools for Students in 2026 — No Signup Needed',
      'Top 15 Free Tools Every Student Needs for College — Complete List',
      'How Students Can Use Free AI Tools to Study Smarter',
      'Free Online Tools That Replace Microsoft Office for Students',
      'How to Use Free Tools to Write Better Essays — Student Guide',
      'Best Free PDF Tools for Students — No Account Required 2026',
    ],
  },
  {
    keyword: 'free online tools',
    toolSlug: 'word-counter',
    cluster: 'productivity',
    category: 'Productivity',
    peakHour: 8,
    relatedSlugs: ['grammar-checker', 'text-summarizer', 'qr-code-generator', 'image-compressor'],
    titles: [
      'Best Free Online Tools of 2026 — 240+ Tools, No Signup Ever',
      'Top 20 Free Online Tools That Replace Expensive Software',
      'Free Online Tools That Save Small Business Owners $500/Month',
      'How QuickToolify\'s 240 Free Tools Replace 15 Paid Apps',
      'Best Free Tools for Freelancers and Content Creators 2026',
      'Free Online Tools vs Paid Software: Honest Comparison 2026',
    ],
  },

  // ── Developer Tools Cluster ───────────────────────────────────────────────
  {
    keyword: 'json formatter online free',
    toolSlug: 'json-formatter',
    cluster: 'developer-tools',
    category: 'Developer Tools',
    peakHour: 10,
    relatedSlugs: ['json-to-csv', 'code-minifier', 'css-minifier', 'html-validator'],
    titles: [
      'Best Free JSON Formatter and Validator Online 2026',
      'How to Format and Validate JSON in Your Browser — Free Tool',
      'JSON Formatter Online vs VS Code Extension — Which is Faster?',
      'How to Fix JSON Parse Errors Fast — Formatter Guide',
      'Best Developer Tools Online Free — No Install, No Signup 2026',
    ],
  },

  // ── QR/Barcode Cluster ────────────────────────────────────────────────────
  {
    keyword: 'qr code generator free',
    toolSlug: 'qr-code-generator',
    cluster: 'business-tools',
    category: 'Business Tools',
    peakHour: 9,
    relatedSlugs: ['barcode-generator', 'image-compressor', 'image-converter'],
    titles: [
      'Best Free QR Code Generator — No Signup, No Expiry 2026',
      'How to Create a QR Code for Your Business Free — Complete Guide',
      'Dynamic vs Static QR Codes: Which Should You Use?',
      'How to Add a QR Code to Your Business Card for Free',
      'Free QR Code Generator With Logo — Step by Step Guide 2026',
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  // TIER 1 HIGH-CPC TOPICS — USA/UK/Canada Audience (Added July 2026)
  // CPC: $0.5–$3 per click | Audience: Professionals, Creators, Remote Workers
  // Content Angle: Productivity · Professional · Privacy · Browser-based · No signup
  // ══════════════════════════════════════════════════════════════════════════

  // ── #1 YouTube Downloader — 2,618 views, #1 page ─────────────────────────
  {
    keyword: 'download youtube videos free hd',
    toolSlug: 'youtube-video-downloader',
    cluster: 'video-tools',
    category: 'Video Tools',
    peakHour: 14, // Afternoon — USA/UK content creators
    relatedSlugs: ['video-compressor', 'video-trimmer', 'video-to-mp3', 'video-editor'],
    titles: [
      'How to Download YouTube Videos Free HD — No App Needed (2026)',
      'Download YouTube Videos Free in 1080p — No Software, No Signup',
      'YouTube Video Downloader Free Online — Works in Any Browser 2026',
      'How to Save YouTube Videos Offline for Free — Browser-Only Method',
      'Best Free YouTube Downloader Without Ads, No Install Required',
      'Download YouTube HD Videos Free — 5 Safe Methods That Work 2026',
      'How to Download YouTube Videos on iPhone Free — No App Store Needed',
      'Free YouTube to MP4 Downloader — 4K, 1080p, 720p — No Signup',
    ],
  },

  // ── #2 YouTube Monetization Checker — USA creators, high CPC ─────────────
  {
    keyword: 'youtube monetization checker',
    toolSlug: 'youtube-channel-checker',
    cluster: 'video-tools',
    category: 'Video Tools',
    peakHour: 10, // Morning — USA creators check stats
    relatedSlugs: ['youtube-video-downloader', 'video-editor', 'website-traffic-checker', 'backlinks-checker'],
    titles: [
      'YouTube Monetization Checker — How to Check If Your Channel Qualifies',
      'Free YouTube Channel Monetization Checker — Instant Results 2026',
      'How to Check If a YouTube Channel Is Monetized — Free Tool',
      'YouTube Monetization Requirements 2026 — Are You Eligible?',
      'How Long Does YouTube Monetization Take? Complete Guide 2026',
      'YouTube 1000 Subscribers + 4000 Hours — Track Progress Free',
      'How to Check YouTube Channel Statistics Without Login — Free Tool',
    ],
  },

  // ── #3 AI Image Unblur — Tier 1 AI keyword, high CPC ────────────────────
  {
    keyword: 'unblur image free ai',
    toolSlug: 'image-unblur',
    cluster: 'image-tools',
    category: 'AI Tools',
    peakHour: 11,
    relatedSlugs: ['image-upscaler', 'image-background-remover', 'ai-image-generator', 'image-compressor'],
    titles: [
      'Best Free AI Image Unblur Tools — Fix Blurry Photos Instantly 2026',
      'How to Unblur a Photo for Free Using AI — No Photoshop Needed',
      'Free AI Photo Enhancer — Sharpen Blurry Images Instantly Online',
      'Unblur Image Free: Top 5 AI Tools That Actually Work (2026)',
      'How to Fix Blurry Photos Free Online — AI Sharpening Guide',
      'Best Free AI Image Sharpener — Restore Old Blurry Photos Instantly',
      'How to Unblur Screenshots, IDs, and Documents Free — AI Tool',
    ],
  },

  // ── #4 PDF Translator — 369 views, high search + Tier 1 CPC ─────────────
  {
    keyword: 'pdf translator free online',
    toolSlug: 'pdf-translator',
    cluster: 'pdf-tools',
    category: 'PDF Tools',
    peakHour: 9,
    relatedSlugs: ['pdf-editor', 'pdf-to-word-converter', 'pdf-compressor', 'language-translator'],
    titles: [
      'Free PDF Translator Online — 100+ Languages, No Signup Required',
      'How to Translate a PDF Document Free Online — Instant Results',
      'Best Free PDF Translator Tools 2026 — Full Document Translation',
      'Translate PDF to English Free Without Losing Formatting',
      'How to Translate Legal Documents, Contracts, and Reports Free Online',
      'Free PDF Translation vs Google Translate — Which Preserves Format?',
      'How to Translate a Scanned PDF Free Online — OCR + Translation Guide',
    ],
  },

  // ── #5 Ghibli AI Generator — Viral 2025-2026 trend ───────────────────────
  {
    keyword: 'ghibli art ai generator free',
    toolSlug: 'ai-image-generator',
    cluster: 'image-tools',
    category: 'AI Tools',
    peakHour: 15, // Afternoon — creative/social media users
    relatedSlugs: ['image-background-remover', 'image-upscaler', 'ai-image-generator', 'image-compressor'],
    titles: [
      'Ghibli Art AI Generator — Turn Your Photo into Studio Ghibli Art Free',
      'Free Ghibli AI Art Generator — No Signup, Instant Results 2026',
      'How to Make Ghibli-Style Art from Your Photo Free Online',
      'Best Free Studio Ghibli AI Filter Tools — Tested & Ranked 2026',
      'Turn Any Photo into Ghibli Anime Art Free — Step by Step Guide',
      'Ghibli AI Art Generator vs Midjourney: Which Looks More Authentic?',
      'Make Your Profile Picture Ghibli Style Free — No App Needed',
    ],
  },

  // ── #6 Remote Workers Tools — USA/UK/Canada, high CPC ────────────────────
  {
    keyword: 'best free online tools for remote workers',
    toolSlug: 'word-counter',
    cluster: 'productivity',
    category: 'Productivity',
    peakHour: 8, // Early morning — remote workers starting day
    relatedSlugs: ['pdf-compressor', 'image-compressor', 'grammar-checker', 'qr-code-generator'],
    titles: [
      'Best Free Online Tools for Remote Workers 2026 — Ultimate Guide',
      'Top 20 Free Tools Every Remote Worker Needs in 2026',
      'How Remote Workers Save $500/Month Using Free Online Tools',
      'Best Free Productivity Tools for Work From Home — No Subscription',
      'Free Online Tools That Replace Zoom, Slack, and Adobe — 2026 List',
      'Remote Work Toolkit 2026: 15 Free Tools Professional Teams Use',
      'Best Free Browser-Based Tools for Distributed Teams 2026',
    ],
  },

  // ── #7 Compress PDF (Tier 1 angle — professional use case) ───────────────
  {
    keyword: 'compress pdf without losing quality',
    toolSlug: 'pdf-compressor',
    cluster: 'pdf-tools',
    category: 'PDF Tools',
    peakHour: 9,
    relatedSlugs: ['merge-pdf', 'pdf-editor', 'pdf-to-word-converter', 'image-to-pdf'],
    titles: [
      'How to Compress PDF Without Losing Quality — Free Online 2026',
      'Compress PDF for Email Free — Keep Quality, Reduce Size by 90%',
      'Best Free PDF Compressor That Doesn\'t Destroy Image Quality',
      'How to Compress a PDF to Under 1MB Free — Step by Step Guide',
      'Compress PDF for WhatsApp, Gmail, and LinkedIn Free — Quick Guide',
      'Professional PDF Compression Free — Law Firms, Accountants, HR Guide',
      'How to Batch Compress PDFs Free — Process 50 Files at Once',
    ],
  },

  // ── #8 Background Remover — High CPC, e-commerce angle ───────────────────
  {
    keyword: 'ai background remover free',
    toolSlug: 'image-background-remover',
    cluster: 'image-tools',
    category: 'AI Tools',
    peakHour: 7,
    relatedSlugs: ['image-compressor', 'image-editor', 'ai-image-generator', 'image-upscaler'],
    titles: [
      'Free AI Background Remover — Remove Background in One Click 2026',
      'Best Free AI Background Remover vs Remove.bg — Honest Comparison',
      'How to Remove Background from Product Photos Free — E-commerce Guide',
      'Free Background Remover for Amazon, Etsy, Shopify Sellers — 2026',
      'AI Background Remover Free — No Signup, No Watermark, Instant Results',
      'How to Make a Transparent Background Free — No Photoshop Needed',
      'Best Free Background Remover for LinkedIn Profile Photos 2026',
    ],
  },

  // ── #9 Screen Recorder — Remote work, Tier 1 audience ────────────────────
  {
    keyword: 'free screen recorder online no watermark',
    toolSlug: 'screen-recorder',
    cluster: 'video-tools',
    category: 'Video Tools',
    peakHour: 13, // After lunch — professionals recording demos/tutorials
    relatedSlugs: ['video-compressor', 'video-editor', 'video-trimmer', 'video-to-mp3'],
    titles: [
      'Best Free Screen Recorder Online — No Watermark, No Signup 2026',
      'Free Screen Recording Without Downloading Software — Browser Only',
      'How to Record Your Screen Free Without Watermark — 2026 Guide',
      'Best Free Screen Recorder for Remote Workers and Educators 2026',
      'Free Screen Recorder vs OBS vs Loom — Which is Best in 2026?',
      'How to Record a Video of Your Screen Free on Mac and Windows',
      'Free Screen Recorder for Zoom Meetings and Tutorial Videos 2026',
    ],
  },

  // ── #10 YouTube to MP3 — Huge search volume globally ─────────────────────
  {
    keyword: 'convert youtube to mp3 free',
    toolSlug: 'youtube-to-mp3',
    cluster: 'video-tools',
    category: 'Video Tools',
    peakHour: 16, // Late afternoon — global peak for music/podcast downloads
    relatedSlugs: ['youtube-video-downloader', 'video-to-mp3', 'mp3-cutter-trimmer-online', 'audio-converter'],
    titles: [
      'How to Convert YouTube to MP3 Free Safely — 2026 Complete Guide',
      'Best Free YouTube to MP3 Converter — Fast, Safe, No Signup',
      'Convert YouTube to MP3 320kbps Free — Best Quality Method 2026',
      'Is It Legal to Convert YouTube to MP3? What You Need to Know',
      'YouTube to MP3 Free: 5 Safe Methods That Work in 2026',
      'How to Download YouTube Playlist as MP3 Free — Bulk Converter',
      'Convert YouTube to MP3 on iPhone and Android Free — No App Needed',
    ],
  },
]

// ─── Get a topic by keyword ───────────────────────────────────────────────────

export function getTopicByKeyword(keyword: string): BlogTopic | undefined {
  return BLOG_TOPICS.find(t =>
    t.keyword.toLowerCase() === keyword.toLowerCase()
  )
}

// ─── Get next topic to write (round-robin, avoids repeats) ───────────────────
// Pass usedKeywords from Supabase to skip already-published topics

export function getNextTopic(usedKeywords: string[] = []): BlogTopic {
  const available = BLOG_TOPICS.filter(t => !usedKeywords.includes(t.keyword))
  if (available.length === 0) return BLOG_TOPICS[Math.floor(Math.random() * BLOG_TOPICS.length)]
  return available[Math.floor(Math.random() * available.length)]
}

// ─── Get topics due to post at current hour ────────────────────────────────
// Used by multi-cron: only post topics whose peak hour matches now

export function getTopicsForHour(utcHour: number, count: number = 2): BlogTopic[] {
  // First: topics whose exact peak hour matches
  const exact = BLOG_TOPICS.filter(t => t.peakHour === utcHour)
  if (exact.length >= count) return exact.slice(0, count)

  // Fill with adjacent hours (±1)
  const adjacent = BLOG_TOPICS.filter(t =>
    Math.abs(t.peakHour - utcHour) <= 1 && t.peakHour !== utcHour
  )
  return [...exact, ...adjacent].slice(0, count)
}

// ─── Get all topics for a cluster (for internal linking) ─────────────────────

export function getClusterTopics(cluster: string): BlogTopic[] {
  return BLOG_TOPICS.filter(t => t.cluster === cluster)
}
