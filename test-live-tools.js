#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const https = require('https');

// Read and parse categories.ts to get all tool slugs
const categoriesPath = path.join(__dirname, 'lib', 'categories.ts');
const categoriesContent = fs.readFileSync(categoriesPath, 'utf8');

// Extract all tool slugs
const toolRegex = /slug:\s*['"`]([^'"`]+)['"`]/g;
const allToolSlugs = [];
let match;

while ((match = toolRegex.exec(categoriesContent)) !== null) {
  const slug = match[1];
  // Filter out category slugs (they would be directory-like)
  if (!slug.includes('-tools') && slug !== 'image-tools' && slug !== 'seo-tools') {
    if (!allToolSlugs.includes(slug)) {
      allToolSlugs.push(slug);
    }
  }
}

// Try multiple URLs - domain first, then preview
const baseUrls = [
  'https://www.quicktoolify.com',
  'https://quicktoolify-ldn14q629-vinodgoswami3063-gmailcoms-projects.vercel.app'
];

let BASE_URL = baseUrls[0];

function makeRequest(url) {
  return new Promise((resolve) => {
    const req = https.get(url, { timeout: 4000 }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        const success = res.statusCode === 200 && data.length > 100;
        resolve({ statusCode: res.statusCode, success, slug: url.split('/').pop() });
      });
    });

    req.on('timeout', () => { req.destroy(); resolve({ statusCode: 0, success: false, slug: url.split('/').pop(), error: 'timeout' }); });
    req.on('error', () => { resolve({ statusCode: 0, success: false, slug: url.split('/').pop(), error: 'error' }); });
  });
}

async function testAllTools() {
  console.log(`\n🔍 LIVE SITE TESTING - ALL TOOLS\n`);
  console.log(`Base URL: ${BASE_URL}`);
  console.log(`Total Tools to Test: ${allToolSlugs.length}\n`);
  console.log('=' .repeat(70) + '\n');

  const results = { success: [], failed: [] };
  
  // Test in parallel batches of 10
  for (let i = 0; i < allToolSlugs.length; i += 10) {
    const batch = allToolSlugs.slice(i, i + 10);
    const promises = batch.map(slug => makeRequest(`${BASE_URL}/tools/${slug}`));
    const batchResults = await Promise.all(promises);
    
    batchResults.forEach(result => {
      if (result.success) {
        results.success.push(result.slug);
        process.stdout.write('✅');
      } else {
        results.failed.push({ slug: result.slug, status: result.statusCode, error: result.error });
        process.stdout.write('❌');
      }
    });
    
    if ((i + 10) % 50 === 0) {
      console.log(` ${Math.min(i + 10, allToolSlugs.length)}/${allToolSlugs.length}`);
    }
  }

  console.log(`\n\n${'='.repeat(70)}\n`);
  console.log(`📊 LIVE SITE TEST RESULTS\n`);
  console.log(`✅ WORKING TOOLS: ${results.success.length}/${allToolSlugs.length}`);
  console.log(`❌ FAILED/UNREACHABLE: ${results.failed.length}\n`);

  if (results.failed.length > 0 && results.failed.length <= 20) {
    console.log(`Failed Tools:\n`);
    results.failed.forEach(f => {
      console.log(`  ❌ ${f.slug} (${f.status || f.error})`);
    });
  } else if (results.failed.length > 20) {
    console.log(`Failed Tools (showing first 20):\n`);
    results.failed.slice(0, 20).forEach(f => {
      console.log(`  ❌ ${f.slug} (${f.status || f.error})`);
    });
    console.log(`  ... and ${results.failed.length - 20} more\n`);
  }

  const percentage = Math.round((results.success.length / allToolSlugs.length) * 100);
  console.log(`\n${'='.repeat(70)}`);
  console.log(`\n📈 SUCCESS RATE: ${percentage}%\n`);

  if (percentage === 100) {
    console.log(`🚀 ALL ${allToolSlugs.length} TOOLS ARE LIVE AND WORKING!\n`);
  }
}

testAllTools().catch(console.error);
