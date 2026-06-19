const fs = require('fs');
const path = require('path');
const slugs = ['age-calculator-online','ai-press-release-generator','article-generator','audio-to-text-converter-pro','code-generator','content-optimizer','countdown-timer-online','csv-to-json-converter-online','email-server-status-checker','epub-pdf-converter','ip-whois-lookup-advanced','meta-description-writer','mp3-cutter-trimmer-online','mp4-to-gif','paraphrase-tool','plagiarism-checker-advanced','plagiarism-detector-pro','port-scanner-security-check','processing','qr-code-generator-free','random-color-generator-palette','random-name-generator-free','result','style-converter','summary-generator','svg-to-png','text-sentiment-analyzer-advanced','video-to-mp3','video-to-mp3-advanced','website-downtime-checker'];
for (const slug of slugs) {
  const file = path.join('app', 'tools', slug, 'page.tsx');
  if (!fs.existsSync(file)) {
    console.log(`${slug}|MISSINGFILE`);
    continue;
  }
  const content = fs.readFileSync(file, 'utf8');
  const categorySlug = (content.match(/categorySlug:\s*['\"]([^'\"]+)['\"]/m) || [])[1] || '';
  const category = (content.match(/category:\s*['\"]([^'\"]+)['\"]/m) || [])[1] || '';
  const pageSlug = (content.match(/slug:\s*['\"]([^'\"]+)['\"]/m) || [])[1] || '';
  const title = (content.match(/title:\s*['\"]([^'\"]+)['\"]/m) || [])[1] || '';
  const desc = (content.match(/description:\s*['\"]([^'\"]+)['\"]/m) || [])[1] || '';
  console.log(`${slug}|${categorySlug}|${category}|${pageSlug}|${title}|${desc}`);
}
