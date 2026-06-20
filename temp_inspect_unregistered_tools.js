const fs = require('fs');
const path = require('path');
const slugs = ['age-calculator-online','ai-press-release-generator','article-generator','audio-to-text-converter-pro','code-generator','content-optimizer','countdown-timer-online','csv-to-json-converter-online','email-server-status-checker','epub-pdf-converter','ip-whois-lookup-advanced','meta-description-writer','mp3-cutter-trimmer-online','mp4-to-gif','paraphrase-tool','plagiarism-checker-advanced','plagiarism-detector-pro','port-scanner-security-check','processing','qr-code-generator-free','random-color-generator-palette','random-name-generator-free','result','style-converter','summary-generator','svg-to-png','text-sentiment-analyzer-advanced','video-to-mp3','video-to-mp3-advanced','website-downtime-checker'];
function extractProps(content){
  const match = content.match(/<ToolHeader([\s\S]*?)\/>/m);
  if(!match) return {};
  const block = match[1];
  const re = /([A-Za-z0-9_]+)\s*=\s*['\"]([^'\"]+)['\"]/g;
  const props = {};
  let m;
  while((m=re.exec(block))){ props[m[1]] = m[2]; }
  return props;
}
for(const slug of slugs){
  const file = path.join('app','tools',slug,'page.tsx');
  if(!fs.existsSync(file)){
    console.log(`${slug}|MISSINGFILE`);
    continue;
  }
  const content = fs.readFileSync(file,'utf8');
  const props = extractProps(content);
  console.log(JSON.stringify({ slug, categorySlug: props.categorySlug||'', category: props.category||'', pageSlug: props.slug||'', title: props.title||'', subtitle: props.subtitle||'', fileExists: true }));
}
