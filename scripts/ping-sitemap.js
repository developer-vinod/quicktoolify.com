// Ping Google and Bing with sitemap URL to request reindexing
// Usage: `npm run ping-sitemap` or set SITEMAP_URL env var
const sitemapUrl = process.env.SITEMAP_URL || 'https://www.quicktoolify.com/sitemap.xml'
const endpoints = [
  `https://www.google.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`,
  `https://www.bing.com/webmaster/ping.aspx?siteMap=${encodeURIComponent(sitemapUrl)}`,
]

async function ping(url) {
  try {
    const res = await fetch(url, { method: 'GET' })
    console.log(`${url} -> ${res.status} ${res.statusText}`)
  } catch (err) {
    console.error(`${url} -> error: ${err.message}`)
  }
}

;(async () => {
  console.log('Pinging sitemap endpoints for', sitemapUrl)
  for (const e of endpoints) await ping(e)
  console.log('Done')
})()
