const fs = require('fs')
const path = require('path')

const root = process.cwd()
const exportDir = process.env.GSC_EXPORT_DIR || 'C:/Users/LENOVO/Downloads/tools-screenshort'
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.quicktoolify.com'

function readCsv(fileName) {
  const file = path.join(exportDir, fileName)
  if (!fs.existsSync(file)) return { file, header: [], rows: [] }
  const lines = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/).filter(Boolean)
  return {
    file,
    header: lines[0] ? lines[0].split(',') : [],
    rows: lines.slice(1),
  }
}

function parseChart() {
  const csv = readCsv('Chart.csv')
  const rows = csv.rows.map((line) => {
    const [date, clicks, impressions, ctr, position] = line.split(',')
    return {
      date,
      clicks: Number(clicks || 0),
      impressions: Number(impressions || 0),
      ctr,
      position,
    }
  })

  return {
    days: rows.length,
    firstDate: rows[0]?.date || '',
    lastDate: rows[rows.length - 1]?.date || '',
    totalClicks: rows.reduce((sum, row) => sum + row.clicks, 0),
    totalImpressions: rows.reduce((sum, row) => sum + row.impressions, 0),
    nonZeroDays: rows.filter((row) => row.clicks > 0 || row.impressions > 0).length,
  }
}

function extractLiveCategoryTools() {
  const categoriesFile = path.join(root, 'lib', 'categories.ts')
  const text = fs.readFileSync(categoriesFile, 'utf8')
  const slugs = [...text.matchAll(/slug:\s*'([^']+)'[\s\S]{0,220}?isLive:\s*true/g)].map((match) => match[1])
  return [...new Set(slugs)]
}

function existingToolPageSlugs() {
  const toolsDir = path.join(root, 'app', 'tools')
  return fs.readdirSync(toolsDir).filter((slug) => {
    return fs.existsSync(path.join(toolsDir, slug, 'page.tsx'))
  })
}

function buildReport() {
  const chart = parseChart()
  const dimensions = [
    ['Queries.csv', readCsv('Queries.csv').rows.length],
    ['Pages.csv', readCsv('Pages.csv').rows.length],
    ['Countries.csv', readCsv('Countries.csv').rows.length],
    ['Devices.csv', readCsv('Devices.csv').rows.length],
    ['Search appearance.csv', readCsv('Search appearance.csv').rows.length],
  ]

  const liveTools = extractLiveCategoryTools()
  const existingTools = new Set(existingToolPageSlugs())
  const missingLiveTools = liveTools.filter((slug) => !existingTools.has(slug))
  const sitemapToolCount = liveTools.length - missingLiveTools.length

  const lines = [
    '# Google Search Console Recovery Audit',
    '',
    `Generated: ${new Date().toISOString()}`,
    `Export folder: ${exportDir}`,
    `Primary site URL: ${siteUrl}`,
    '',
    '## Search Console Export Summary',
    '',
    `- Date range: ${chart.firstDate || 'n/a'} to ${chart.lastDate || 'n/a'}`,
    `- Days exported: ${chart.days}`,
    `- Total clicks: ${chart.totalClicks}`,
    `- Total impressions: ${chart.totalImpressions}`,
    `- Days with any data: ${chart.nonZeroDays}`,
    ...dimensions.map(([file, count]) => `- ${file}: ${count} data rows`),
    '',
    '## Indexing Readiness',
    '',
    `- Live tools listed in categories: ${liveTools.length}`,
    `- Tool pages that actually exist: ${sitemapToolCount}`,
    `- Live category tools excluded from sitemap because the page is missing: ${missingLiveTools.length}`,
    '',
    '## Missing Live Tool Slugs Excluded From Sitemap',
    '',
    ...(missingLiveTools.length ? missingLiveTools.map((slug) => `- ${slug}`) : ['- None']),
    '',
    '## Required GSC Actions',
    '',
    `1. Submit sitemap: ${siteUrl}/sitemap.xml`,
    `2. Inspect and request indexing for: ${siteUrl}/`,
    `3. Inspect and request indexing for top tool pages such as ${siteUrl}/tools/image-compressor and ${siteUrl}/tools/pdf-compressor.`,
    '4. Do not use Removals for all old URLs unless a URL exposes private, illegal, or harmful content. Let 301/410/canonical signals settle naturally.',
    '5. Check Page indexing again after Google recrawls. Search Console reports can lag by several days.',
    '',
    '## Interpretation',
    '',
    chart.totalImpressions === 0
      ? 'The export has zero impressions and empty query/page dimensions. This means there is no query-level data to optimize yet; the priority is crawl discovery, sitemap submission, redirects, and canonical cleanup.'
      : 'The export has search data. Prioritize pages with high impressions, low CTR, and average positions between 4 and 20.',
  ]

  return lines.join('\n')
}

const report = buildReport()
const outFile = path.join(root, 'scripts', 'gsc-recovery-report.md')
fs.writeFileSync(outFile, report, 'utf8')
console.log(report)
console.log(`\nWrote ${outFile}`)
