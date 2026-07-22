// Direct Hilltop API fetch using local .env.local credentials
const fs = require('fs');
const path = require('path');

// load simple .env.local parser (no external deps)
function loadEnv(envPath) {
  try {
    const txt = fs.readFileSync(envPath, 'utf8');
    txt.split(/\r?\n/).forEach(line => {
      const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)?\s*$/);
      if (!m) return;
      let key = m[1];
      let val = m[2] || '';
      // strip surrounding quotes
      if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
      if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
      process.env[key] = val;
    });
  } catch (e) {
    // ignore
  }
}

loadEnv(path.resolve(__dirname, '..', '.env.local'));

const BASE = process.env.HILLTOP_API_BASE || 'https://user.hilltopads.com';
const KEY = process.env.HILLTOP_API_KEY;

if (!KEY) {
  console.error('HILLTOP_API_KEY not set in .env.local');
  process.exit(1);
}

const endpoints = [
  { path: '/publisher/listStats', name: 'stats' },
  { path: '/publisher/inventory', name: 'inventory' },
  { path: '/publisher/antiAdBlock', name: 'antiAdBlock' }
];

async function run() {
  const baseVariants = [
    BASE,
    `${BASE}/api`,
    `${BASE}/public-api`,
    `${BASE}/api/v1`,
    `https://api.hilltopads.com`,
    `https://api.hilltopads.com/api`
  ];

  for (const ep of endpoints) {
    const attempts = [];
    for (const b of baseVariants) {
      const urlBase = `${b}${ep.path}`;
      attempts.push({ desc: `${b} Authorization: Bearer`, url: urlBase, headers: { Accept: 'application/json', Authorization: `Bearer ${KEY}` } });
      attempts.push({ desc: `${b} X-API-Key header`, url: urlBase, headers: { Accept: 'application/json', 'X-API-Key': KEY } });
      attempts.push({ desc: `${b} Api-Key header`, url: urlBase, headers: { Accept: 'application/json', 'Api-Key': KEY } });
      attempts.push({ desc: `${b} query ?api_key=`, url: `${urlBase}?api_key=${encodeURIComponent(KEY)}`, headers: { Accept: 'application/json' } });
      attempts.push({ desc: `${b} query ?key=`, url: `${urlBase}?key=${encodeURIComponent(KEY)}`, headers: { Accept: 'application/json' } });
    }

    let got = false;
    for (const at of attempts) {
      try {
        const res = await fetch(at.url, { method: 'GET', headers: at.headers });
        const text = await res.text();
        const isJson = text && (text.trim().startsWith('{') || text.trim().startsWith('['));
        console.log('\n---- ' + ep.name + ' attempt: ' + at.desc + ' -> status=' + res.status + ' url=' + at.url);
        if (isJson) {
          let data;
          try { data = JSON.parse(text); } catch { data = text; }
          console.log(JSON.stringify(data, null, 2));
          got = true;
          break;
        } else {
          console.log('Non-JSON response (first 400 chars):\n' + (text ? text.slice(0, 400) : '<empty>'));
        }
      } catch (err) {
        console.error('error', at.desc, err && err.message ? err.message : err);
      }
    }
    if (!got) console.warn('No JSON response for', ep.path, '- check API key or base URL');
  }
}

run();
