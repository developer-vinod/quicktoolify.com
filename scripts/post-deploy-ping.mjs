/**
 * post-deploy-ping.mjs
 * Run after every deploy to ping Google/Bing with fresh sitemap
 * Usage: node scripts/post-deploy-ping.mjs
 *
 * Add to package.json scripts: "postbuild": "node scripts/post-deploy-ping.mjs"
 * Or run manually after deploy.
 */

const SITE = 'https://www.quicktoolify.com';
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || 'd2834c24d85ea03c343c96ee20346c0e';

async function pingIndexNow(urls) {
  try {
    const res = await fetch('https://api.indexnow.org/IndexNow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: 'www.quicktoolify.com',
        key: INDEXNOW_KEY,
        keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
        urlList: urls.slice(0, 10000),
      }),
    });
    console.log(`[IndexNow] ${urls.length} URLs → ${res.status}`);
  } catch (e) {
    console.error('[IndexNow] Error:', e.message);
  }
}

async function pingGoogleSitemap() {
  try {
    const sitemapUrl = encodeURIComponent(`${SITE}/sitemap.xml`);
    const res = await fetch(`https://www.google.com/ping?sitemap=${sitemapUrl}`);
    console.log(`[Google Ping] Sitemap → ${res.status}`);
  } catch (e) {
    console.error('[Google Ping] Error:', e.message);
  }
}

async function pingBingSitemap() {
  try {
    const sitemapUrl = encodeURIComponent(`${SITE}/sitemap.xml`);
    const res = await fetch(`https://www.bing.com/indexnow?url=${encodeURIComponent(SITE)}&key=${INDEXNOW_KEY}`);
    console.log(`[Bing Ping] → ${res.status}`);
  } catch (e) {
    console.error('[Bing Ping] Error:', e.message);
  }
}

// High-priority tool pages to ping immediately
const HIGH_PRIORITY_URLS = [
  `${SITE}/`,
  `${SITE}/tools/image-compressor`,
  `${SITE}/tools/pdf-compressor`,
  `${SITE}/tools/image-background-remover`,
  `${SITE}/tools/merge-pdf`,
  `${SITE}/tools/word-counter`,
  `${SITE}/tools/password-generator`,
  `${SITE}/tools/qr-code-generator-free`,
  `${SITE}/tools/grammar-checker`,
  `${SITE}/tools/json-formatter`,
  `${SITE}/tools/resume-builder`,
  `${SITE}/tools/youtube-downloader`,
  `${SITE}/tools/pdf-to-jpg`,
  `${SITE}/tools/jpg-to-png`,
  `${SITE}/tools/png-to-jpg`,
  `${SITE}/tools/image-resizer`,
  `${SITE}/tools/image-cropper`,
  `${SITE}/tools/video-to-mp3`,
  `${SITE}/tools/text-to-speech`,
  `${SITE}/tools/plagiarism-checker`,
  `${SITE}/tools/paraphrase-tool`,
  `${SITE}/tools/ai-summarizer`,
  `${SITE}/tools/article-generator`,
  `${SITE}/tools/heic-to-jpg`,
  `${SITE}/tools/webp-converter`,
  `${SITE}/tools/split-pdf`,
  `${SITE}/tools/unlock-pdf`,
  `${SITE}/tools/rotate-pdf`,
  `${SITE}/tools/pdf-to-excel`,
  `${SITE}/tools/word-to-pdf`,
  `${SITE}/tools/base64-encoder`,
  `${SITE}/tools/url-encoder`,
  `${SITE}/tools/hash-generator`,
  `${SITE}/tools/uuid-generator`,
  `${SITE}/tools/regex-tester`,
  `${SITE}/tools/sql-formatter`,
  `${SITE}/tools/css-formatter`,
  `${SITE}/tools/javascript-minifier`,
  `${SITE}/tools/html-minifier`,
  `${SITE}/tools/color-picker`,
  `${SITE}/tools/hex-to-rgb`,
  `${SITE}/tools/rgb-to-hex`,
  `${SITE}/tools/age-calculator`,
  `${SITE}/tools/currency-converter`,
  `${SITE}/tools/unit-converter`,
  `${SITE}/tools/unix-timestamp-converter`,
  `${SITE}/tools/timezone-converter`,
  `${SITE}/tools/date-calculator`,
  `${SITE}/tools/what-is-my-ip`,
  `${SITE}/tools/dns-lookup`,
];

console.log('\n🚀 Post-deploy SEO ping starting...\n');
await Promise.all([
  pingIndexNow(HIGH_PRIORITY_URLS),
  pingGoogleSitemap(),
  pingBingSitemap(),
]);
console.log('\n✅ Post-deploy ping done!\n');
