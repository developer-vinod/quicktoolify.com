// Simple script to call the local proxy route and print Hilltop stats.
// Usage: node scripts/fetch-hilltop-stats.js
const fetch = require('node-fetch');

async function main() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${base}/api/hilltop/stats`);
    const json = await res.json();
    console.log(JSON.stringify(json, null, 2));
  } catch (e) {
    console.error('failed to fetch stats:', e.message || e);
    process.exit(1);
  }
}

main();
