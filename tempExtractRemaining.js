const fs = require('fs');
const path = require('path');

// Missing pages (excluding processing and result)
const missing = ['code-generator','csv-to-json-converter-online','email-server-status-checker','epub-pdf-converter','ip-whois-lookup-advanced','meta-description-writer','mp4-to-gif','plagiarism-checker-advanced','port-scanner-security-check','qr-code-generator-free','random-color-generator-palette','random-name-generator-free','svg-to-png','video-to-mp3-advanced','website-downtime-checker'];

const result = [];

missing.forEach(slug => {
  const pageFile = path.join('app/tools', slug, 'page.tsx');
  if (fs.existsSync(pageFile)) {
    const content = fs.readFileSync(pageFile, 'utf8');
    // Extract ToolHeader props
    const match = content.match(/<ToolHeader\s+([^>]*?)\/>/s);
    if (match) {
      const props = match[1];
      const titleMatch = props.match(/title=["']([^"']+)["']/);
      const keywordMatch = props.match(/keyword=["']([^"']+)["']/);
      const descMatch = props.match(/description=["']([^"']+)["']/);
      
      if (titleMatch) {
        result.push({
          slug,
          title: titleMatch[1],
          description: descMatch ? descMatch[1] : '',
          keyword: keywordMatch ? keywordMatch[1] : ''
        });
      }
    }
  }
});

result.forEach(item => {
  console.log(`${item.slug}|${item.title}|${item.description}|${item.keyword}`);
});
