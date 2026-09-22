/**
 * add-stats-bars.mjs
 * Injects stats bar + SEO content section into all tool pages
 * that have ToolHeader + HowItWorks but are missing j2p-stats-bar
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs'
import { join } from 'path'

const TOOLS_DIR = 'e:/xampp/htdocs/New quicktoolify/app/tools'

// Category-based default stats
const catStats = {
  'image-tools':     ['Instant Process', 'Browser-based', 'No Upload', '100% Free'],
  'pdf-tools':       ['Instant Process', 'Browser-based', 'No Watermark', '100% Free'],
  'audio-tools':     ['Multiple Formats', 'Instant Process', 'Browser-based', '100% Free'],
  'video-tools':     ['Multiple Formats', 'Instant Process', 'Browser-based', '100% Free'],
  'seo-tools':       ['Instant Analysis', 'Real-time Data', 'No Signup', '100% Free'],
  'developer-tools': ['Instant Results', 'Browser-based', 'All Formats', '100% Free'],
  'text-tools':      ['Instant Results', 'AI-powered', 'No Signup', '100% Free'],
  'ai-writer-tools': ['AI-powered', 'Instant Output', 'No Signup', '100% Free'],
  'calculator-tools':['Accurate Results', 'Instant Calc', 'No Signup', '100% Free'],
  'color-tools':     ['All Color Formats', 'Live Preview', 'CSS Ready', '100% Free'],
  'file-tools':      ['All File Types', 'Instant Process', 'Browser-based', '100% Free'],
  'random-tools':    ['Truly Random', 'Bulk Generate', 'Instant Results', '100% Free'],
  'date-time-tools': ['Accurate Results', 'Any Timezone', 'Instant Calc', '100% Free'],
  'web-tools':       ['Real-time Data', 'Instant Results', 'No Signup', '100% Free'],
  'default':         ['Instant Results', 'No Signup', 'Browser-based', '100% Free'],
}

// Per-tool custom stats and descriptions
const toolOverrides = {
  'audio-converter':    { stats: ['MP3/WAV/AAC/OGG', 'Multiple Formats', 'Instant Convert', '100% Free'], h2: 'Audio Converter — Convert Audio Files Free Online', desc: 'Convert between MP3, WAV, AAC, OGG, FLAC and more. Batch convert multiple files. Browser-based — no upload to server.' },
  'audio-trimmer':      { stats: ['Precise Trim', 'MP3/WAV/AAC', 'Waveform View', '100% Free'], h2: 'Audio Trimmer — Trim and Cut Audio Files Free Online', desc: 'Trim MP3, WAV and audio files to any length. Set exact start and end points. Perfect for ringtones, podcasts and clips.' },
  'backlink-checker':   { stats: ['Real Backlinks', 'Domain Authority', 'Instant Check', '100% Free'], h2: 'Backlink Checker — Check Backlinks to Any Website Free Online', desc: 'Check backlinks to any website. Analyze domain authority, link profile and referring domains. No signup, 100% free.' },
  'blur-image':         { stats: ['Adjustable Blur', 'Privacy Protect', 'Multiple Areas', '100% Free'], h2: 'Blur Image — Blur or Pixelate Images Free Online', desc: 'Blur or pixelate specific areas of any image for privacy. Adjust blur intensity. Perfect for redacting sensitive information.' },
  'coin-flip':          { stats: ['True Random', 'Heads or Tails', 'Instant Result', '100% Free'], h2: 'Coin Flip — Flip a Virtual Coin Online Free', desc: 'Flip a virtual coin online. Get a fair, truly random heads or tails result instantly. Perfect for making decisions and settling debates.' },
  'color-picker':       { stats: ['HEX/RGB/HSL', 'Screen Picker', 'Live Preview', '100% Free'], h2: 'Color Picker — Pick Any Color Get HEX RGB HSL Free Online', desc: 'Pick any color and get HEX, RGB, HSL and HSV values instantly. Screen color picker, color wheel and manual input supported.' },
  'contrast-checker':   { stats: ['WCAG AA/AAA', 'Ratio Checker', 'Pass/Fail', '100% Free'], h2: 'Contrast Checker — WCAG Color Contrast Ratio Checker Free Online', desc: 'Check color contrast ratios against WCAG 2.1 AA (4.5:1) and AAA (7:1) standards. Ensure accessible color combinations for all users.' },
  'currency-converter': { stats: ['150+ Currencies', 'Live Rates', 'Instant Convert', '100% Free'], h2: 'Currency Converter — Convert Currency with Live Exchange Rates Free', desc: 'Convert between 150+ currencies with live exchange rates. Supports USD, EUR, GBP, INR, JPY, AUD and all major currencies.' },
  'date-calculator':    { stats: ['Days Between Dates', 'Add/Subtract Days', 'Leap Year Aware', '100% Free'], h2: 'Date Calculator — Calculate Days Between Dates Free Online', desc: 'Calculate the number of days, weeks and months between two dates. Add or subtract days from any date. Handles leap years automatically.' },
  'dns-lookup':         { stats: ['A/MX/CNAME/TXT', 'Real-time Query', 'All DNS Types', '100% Free'], h2: 'DNS Lookup — Check DNS Records for Any Domain Free Online', desc: 'Check DNS records for any domain — A, AAAA, MX, CNAME, TXT, NS and SOA records. Real-time query results.' },
  'epoch-converter':    { stats: ['Epoch ↔ Date', 'Milliseconds', 'Any Timezone', '100% Free'], h2: 'Epoch Converter — Convert Unix Timestamp to Date Free Online', desc: 'Convert Unix/Epoch timestamps to human-readable dates and back. Supports seconds and milliseconds with timezone support.' },
  'file-compressor':    { stats: ['ZIP Format', 'Multiple Files', 'Up to 90% Smaller', '100% Free'], h2: 'File Compressor — Compress Files to ZIP Free Online', desc: 'Compress multiple files into a ZIP archive instantly. Reduce file sizes by up to 90% for easy sharing and storage.' },
  'gif-to-video-converter': { stats: ['GIF → MP4/WebM', 'High Quality', 'Instant Convert', '100% Free'], h2: 'GIF to Video Converter — Convert GIF to MP4 Free Online', desc: 'Convert animated GIF files to MP4 or WebM video format. Smaller file size, better quality, broader browser support.' },
  'hex-to-decimal-converter': { stats: ['HEX ↔ Decimal', 'Binary Too', 'Instant Convert', '100% Free'], h2: 'Hex to Decimal Converter — Convert HEX to Decimal Free Online', desc: 'Convert hexadecimal to decimal, binary and octal. Essential for programming, computer science and digital electronics.' },
  'html-to-markdown':   { stats: ['HTML → Markdown', 'Clean Output', 'Instant Convert', '100% Free'], h2: 'HTML to Markdown Converter — Convert HTML to Markdown Free Online', desc: 'Convert HTML code to clean Markdown syntax instantly. Perfect for migrating content to GitHub, Jekyll, Hugo or Markdown-based CMS.' },
  'http-status-checker':{ stats: ['All HTTP Codes', 'Redirect Follows', 'Instant Check', '100% Free'], h2: 'HTTP Status Checker — Check Website HTTP Response Code Free Online', desc: 'Check the HTTP status code for any URL instantly. Detects 200 OK, 301/302 redirects, 404 Not Found, 500 Server Errors and more.' },
  'ip-whois-lookup':    { stats: ['IP & Domain', 'Owner Info', 'Registrar Data', '100% Free'], h2: 'IP WHOIS Lookup — Check IP Address & Domain WHOIS Free Online', desc: 'Look up WHOIS information for any IP address or domain. Find owner, registrar, creation date, nameservers and contact information.' },
  'keyword-density-checker': { stats: ['Top Keywords', 'Density %', 'Word Count', '100% Free'], h2: 'Keyword Density Checker — Check Keyword Usage in Content Free Online', desc: 'Analyze keyword density in any text or webpage. Find overused and underused keywords. Optimize content for target SEO keywords.' },
  'lyric-finder':       { stats: ['Any Song', 'Instant Search', 'Full Lyrics', '100% Free'], h2: 'Lyric Finder — Find Song Lyrics Free Online', desc: 'Search and find lyrics for any song instantly. Works for English, Hindi and international songs. No signup required.' },
  'meeting-timezone-finder': { stats: ['200+ Time Zones', 'Find Best Time', 'Multi-City', '100% Free'], h2: 'Meeting Timezone Finder — Find Best Meeting Time Worldwide Free Online', desc: 'Find the best meeting time across multiple time zones. Perfect for scheduling international team calls and avoiding anti-social hours.' },
  'meta-tag-analyzer':  { stats: ['Full SEO Audit', 'OG & Twitter', 'Score & Tips', '100% Free'], h2: 'Meta Tag Analyzer — Analyze Meta Tags for Any URL Free Online', desc: 'Analyze meta title, description, Open Graph, Twitter Card and all SEO tags for any URL. Get optimization tips and a score.' },
  'mp3-cutter':         { stats: ['Precise Trim', 'MP3/WAV/AAC', 'Waveform View', '100% Free'], h2: 'MP3 Cutter — Cut and Trim MP3 Files Free Online', desc: 'Cut and trim MP3 files to any length. Set exact start and end points using waveform view. Create ringtones, short clips and highlights.' },
  'mp4-converter':      { stats: ['MP4/WebM/MOV/AVI', 'Quality Control', 'Instant Convert', '100% Free'], h2: 'MP4 Converter — Convert Video to MP4 Format Free Online', desc: 'Convert between MP4, WebM, MOV, AVI and other video formats. Adjust quality and resolution. Browser-based, no software install.' },
  'mp4-to-gif':         { stats: ['MP4 → GIF', 'Custom FPS', 'Size Control', '100% Free'], h2: 'MP4 to GIF Converter — Convert Video to GIF Free Online', desc: 'Convert MP4 and video files to animated GIF. Set frame rate, size and loop settings. Create GIFs for social media, presentations and memes.' },
  'noise-remover':      { stats: ['AI-powered', 'MP3/WAV/AAC', 'Instant Remove', '100% Free'], h2: 'Noise Remover — Remove Background Noise from Audio Free Online', desc: 'Remove background noise, hiss and static from audio files using AI. Clean up recordings, podcasts, interviews and voice memos.' },
  'number-base-converter': { stats: ['Decimal/Binary/Hex', 'Octal Too', 'Instant Convert', '100% Free'], h2: 'Number Base Converter — Convert Decimal Binary Hex Octal Free Online', desc: 'Convert numbers between decimal, binary, hexadecimal and octal. Essential for programming, computer science and digital electronics.' },
  'page-speed-test':    { stats: ['Core Web Vitals', 'Mobile & Desktop', 'Actionable Tips', '100% Free'], h2: 'Website Speed Test — Test Page Speed & Core Web Vitals Free Online', desc: 'Test website loading speed, Core Web Vitals (LCP, FID, CLS) and performance scores. Get actionable optimization recommendations.' },
  'palette-generator':  { stats: ['5 Color Palettes', 'Complementary', 'HEX & RGB', '100% Free'], h2: 'Color Palette Generator — Create Beautiful Color Palettes Free Online', desc: 'Generate beautiful color palettes based on color theory — complementary, triadic, analogous and monochromatic. Download as CSS.' },
  'password-generator': { stats: ['Cryptographically Secure', 'Custom Length', 'Special Chars', '100% Free'], h2: 'Password Generator — Generate Strong Secure Passwords Free Online', desc: 'Generate cryptographically secure random passwords with custom length and character sets. No passwords stored — 100% private.' },
  'pitch-shifter':      { stats: ['Change Pitch', 'No Speed Change', 'MP3/WAV', '100% Free'], h2: 'Pitch Shifter — Change Audio Pitch Without Changing Speed Free Online', desc: 'Change the pitch of audio files without affecting playback speed. Transpose songs, create voice effects and fix off-key recordings.' },
  'plagiarism-checker': { stats: ['AI Detection', 'Similarity %', 'Source Check', '100% Free'], h2: 'Plagiarism Checker — Check for Duplicate Content Free Online', desc: 'Detect plagiarism and duplicate content in any text. Compare against billions of web pages. Get similarity percentage and source links.' },
  'port-scanner':       { stats: ['Common Ports', 'Custom Range', 'Instant Scan', '100% Free'], h2: 'Port Scanner — Scan Open Ports on Any Host Free Online', desc: 'Scan open ports on any IP address or hostname. Checks common ports (80, 443, 22, 21, 3306) and custom port ranges.' },
  'resume-builder':     { stats: ['ATS-friendly', 'Multiple Templates', 'PDF Export', '100% Free'], h2: 'Resume Builder — Create Professional Resume Free Online | No Signup', desc: 'Build an ATS-friendly professional resume with multiple templates. Export as PDF. No signup, no watermark, 100% free.' },
  'serp-preview':       { stats: ['Google Preview', 'Title & Desc', 'CTR Optimizer', '100% Free'], h2: 'SERP Preview — Preview How Your Page Looks in Google Free Online', desc: 'Preview how your webpage will appear in Google search results. Check title length, meta description and optimize for higher CTR.' },
  'ssl-checker':        { stats: ['SSL Valid/Expired', 'Expiry Date', 'Issuer Info', '100% Free'], h2: 'SSL Certificate Checker — Check SSL Certificate Status Free Online', desc: 'Check SSL certificate validity, expiry date, issuer and chain for any domain. Instantly verify HTTPS is working correctly.' },
  'svg-to-png':         { stats: ['SVG → PNG', 'Custom Size', 'Transparent BG', '100% Free'], h2: 'SVG to PNG Converter — Convert SVG to PNG Free Online in Browser', desc: 'Convert SVG vector files to PNG images in your browser. Set custom dimensions. Preserves transparency. No upload to server.' },
  'tax-calculator':     { stats: ['India Tax Slabs', 'Old & New Regime', 'Instant Calc', '100% Free'], h2: 'Tax Calculator — Calculate Income Tax Free Online | India 2024-25', desc: 'Calculate income tax under old and new tax regimes for India. Updated for 2024-25 tax slabs. Get exact tax liability and savings.' },
  'temperature-converter': { stats: ['°C/°F/K', 'Instant Convert', 'All 3 Scales', '100% Free'], h2: 'Temperature Converter — Convert Celsius Fahrenheit Kelvin Free Online', desc: 'Convert between Celsius, Fahrenheit and Kelvin temperature scales. Instant conversion with formula shown.' },
  'text-case-converter':{ stats: ['UPPER/lower/Title', 'CamelCase', 'Instant Convert', '100% Free'], h2: 'Text Case Converter — Convert Text Case Free Online', desc: 'Convert text to uppercase, lowercase, title case, sentence case, camelCase, snake_case and more. Instant, browser-based.' },
  'text-to-speech':     { stats: ['20+ Languages', 'Natural Voice', 'MP3 Download', '100% Free'], h2: 'Text to Speech — Convert Text to Natural Speech Free Online', desc: 'Convert any text to natural-sounding speech in 20+ languages and accents. Download as MP3. No signup, no limits.' },
  'timestamp-converter':{ stats: ['Epoch ↔ Date', 'Milliseconds', 'Any Timezone', '100% Free'], h2: 'Timestamp Converter — Convert Unix Timestamps Free Online', desc: 'Convert between Unix timestamps, milliseconds and human-readable dates. Supports any timezone. Instant conversion.' },
  'timezone-converter': { stats: ['200+ Time Zones', 'DST Aware', 'Instant Convert', '100% Free'], h2: 'Timezone Converter — Convert Time Between Time Zones Free Online', desc: 'Convert time between any two time zones worldwide. DST auto-adjusted. Perfect for scheduling international meetings and travel.' },
  'traceroute-tool':    { stats: ['Hop-by-Hop', 'Latency Data', 'IP & Host', '100% Free'], h2: 'Traceroute Tool — Trace Network Route to Any Host Free Online', desc: 'Trace the network route to any IP address or hostname. Shows each hop, latency and IP addresses along the path.' },
  'unit-converter':     { stats: ['1000+ Units', 'All Categories', 'Instant Convert', '100% Free'], h2: 'Unit Converter — Convert Length Weight Temperature 1000+ Units Free', desc: 'Convert between 1000+ units across length, weight, temperature, area, volume, speed, pressure and more. Instant results.' },
  'video-compressor':   { stats: ['Up to 80% Smaller', 'Quality Control', 'MP4/WebM', '100% Free'], h2: 'Video Compressor — Reduce Video File Size Free Online', desc: 'Compress video files by up to 80% without visible quality loss. Adjust quality settings. Works for MP4, WebM and MOV files.' },
  'video-to-gif':       { stats: ['MP4 → GIF', 'Custom FPS', 'Size Control', '100% Free'], h2: 'Video to GIF Converter — Convert Video to Animated GIF Free Online', desc: 'Convert MP4 and video clips to animated GIF. Set frame rate, dimensions and loop count. Perfect for social media and presentations.' },
  'video-to-mp3':       { stats: ['Extract Audio', 'MP3/WAV/AAC', 'Instant Convert', '100% Free'], h2: 'Video to MP3 Converter — Extract Audio from Video Free Online', desc: 'Extract and convert audio from any video file to MP3, WAV or AAC. Browser-based — no upload to server. Fast and free.' },
  'volume-booster':     { stats: ['Up to 300%', 'No Quality Loss', 'MP3/WAV/AAC', '100% Free'], h2: 'Volume Booster — Increase Audio Volume Free Online', desc: 'Boost the volume of any audio file by up to 300% without quality loss. Fix quiet recordings, normalize audio levels easily.' },
  'word-counter':       { stats: ['Words & Chars', 'Reading Time', 'Keyword Density', '100% Free'], h2: 'Word Counter — Count Words Characters Sentences Free Online', desc: 'Count words, characters, sentences and paragraphs. Get reading time estimate and keyword frequency. Real-time as you type.' },
  'youtube-downloader': { stats: ['HD 1080p/720p', 'MP4 & Audio', 'Fast Download', '100% Free'], h2: 'YouTube Downloader — Download YouTube Videos HD Free Online', desc: 'Download YouTube videos in HD 1080p, 720p, 480p or MP3 audio. Fast, no software install, no signup required.' },
  'youtube-monetization-checker': { stats: ['Channel Check', 'Subscriber Count', 'Instant Result', '100% Free'], h2: 'YouTube Monetization Checker — Check If Channel is Monetized Free', desc: 'Check if any YouTube channel is monetized. View subscriber count, view count and monetization eligibility status instantly.' },
}

let updated = 0
let skipped = 0
let failed = 0

const dirs = readdirSync(TOOLS_DIR)
for (const dir of dirs) {
  const filePath = join(TOOLS_DIR, dir, 'page.tsx').replace(/\\/g, '/')
  try {
    const content = readFileSync(filePath, 'utf8')
    if (content.includes('j2p-stats-bar')) { skipped++; continue }
    if (!content.includes('ToolHeader')) { failed++; console.log(`NO HEADER: ${dir}`); continue }
    // These tools may have custom content sections but no stats bar
    // If they have ToolHeader but no HowItWorks, inject stats bar after Client component only
    const hasHowItWorks = content.includes('HowItWorks')

    // Get client component name
    const clientMatch = content.match(/import (\w+(?:Client|client)) from/)
    if (!clientMatch) { failed++; console.log(`NO CLIENT: ${dir}`); continue }
    const clientName = clientMatch[1]

    // Get tool override or use defaults
    const override = toolOverrides[dir]
    const stats = override?.stats || catStats['default']
    const h2 = override?.h2 || `${dir.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ')} — Free Online Tool`
    const desc = override?.desc || `Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.`

    // Build stats bar - with or without HowItWorks
    const statsBarOnly = `
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">${stats[0].split(' ')[0]}</span><span className="j2p-stat-lbl">${stats[0].split(' ').slice(1).join(' ') || stats[0]}</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">${stats[1].split(' ')[0]}</span><span className="j2p-stat-lbl">${stats[1].split(' ').slice(1).join(' ') || stats[1]}</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">${stats[2].split(' ')[0]}</span><span className="j2p-stat-lbl">${stats[2].split(' ').slice(1).join(' ') || stats[2]}</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">${stats[3].split(' ')[0]}</span><span className="j2p-stat-lbl">${stats[3].split(' ').slice(1).join(' ') || stats[3]}</span></div>
        </div>`

    const seoSection = `
        <section className="j2p-seo-section" aria-label="About ${dir}">
          <div className="j2p-seo-content">
            <h2 id="about">${h2}</h2>
            <p>${desc}</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Instant Results', description: 'Get results in seconds — no waiting, no processing queue, no delays.' },
                { icon: '🔒', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: '🚫', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: '💯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: '📱', title: 'All Devices', description: 'Works on desktop, tablet and mobile — iPhone, Android, any browser.' },
                { icon: '🌐', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>`

    const statsBar = hasHowItWorks
      ? `${statsBarOnly}\n\n        <SimpleAdSlots position="between" />\n${seoSection}\n\n        <HowItWorks`
      : `${statsBarOnly}\n\n        <SimpleAdSlots position="between" />\n${seoSection}\n\n        `

    // Multiple pattern attempts
    const patterns = [
      // Pattern 1: Client />\n        <SimpleAdSlots between
      new RegExp(`(<${clientName}\\s*/>)\\s*\\n(\\s*<SimpleAdSlots position="between")`),
      // Pattern 2: Client />\n\n        <SimpleAdSlots between
      new RegExp(`(<${clientName}\\s*/>)\\n\\n(\\s*<SimpleAdSlots position="between")`),
      // Pattern 3: Client />\n\n        {/* (for tools with comments after client)
      new RegExp(`(<${clientName}\\s*/>)\\n\\n(\\s*\\{/\\*)`),
    ]

    let matched = false
    for (const pat of patterns) {
      if (pat.test(content)) {
        let newContent
        if (hasHowItWorks) {
          newContent = content.replace(pat, `$1\n${statsBarOnly}\n\n        <SimpleAdSlots position="between" />\n${seoSection}\n\n        $2`)
        } else {
          // For tools without HowItWorks, just inject stats + seo after client
          newContent = content.replace(pat, `$1\n${statsBarOnly}\n\n        <SimpleAdSlots position="between" />\n${seoSection}\n\n        $2`)
        }
        if (newContent !== content) {
          writeFileSync(filePath, newContent, 'utf8')
          updated++
          console.log(`✅ ${dir}`)
          matched = true
          break
        }
      }
    }
    if (!matched) {
      // Last resort: find client component and inject right after it
      const clientIdx = content.indexOf(`<${clientName} />`)
      if (clientIdx !== -1) {
        const afterClient = content.indexOf('\n', clientIdx) + 1
        const insert = `\n${statsBarOnly}\n\n        <SimpleAdSlots position="between" />\n${seoSection}\n`
        const newContent = content.slice(0, afterClient) + insert + content.slice(afterClient)
        writeFileSync(filePath, newContent, 'utf8')
        updated++
        console.log(`✅ (force) ${dir}`)
      } else {
        failed++
        console.log(`❌ no match: ${dir}`)
      }
    }
  } catch (e) {
    failed++
    console.log(`ERROR: ${dir} — ${e.message}`)
  }
}

console.log(`\n✅ Updated: ${updated} | Skipped: ${skipped} | Failed: ${failed}`)
