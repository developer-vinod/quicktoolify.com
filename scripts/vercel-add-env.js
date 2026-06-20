const https = require('https');
const token = process.argv[2];
const projectId = process.argv[3];
const key = process.argv[4];
const value = process.argv[5];
if (!token || !projectId || !key || !value) { console.error('Usage: node vercel-add-env.js <TOKEN> <PROJECT_ID> <KEY> <VALUE>'); process.exit(2); }
const data = JSON.stringify({ key, value, target: ['production'], type: 'plain' });
const options = {
  hostname: 'api.vercel.com', path: `/v9/projects/${projectId}/env`, method: 'POST',
  headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }
};
const req = https.request(options, res=>{
  let s=''; res.on('data',c=>s+=c); res.on('end', ()=>{ console.log('status', res.statusCode); try{console.log(JSON.parse(s));}catch(e){console.log(s);} });
});
req.on('error', e=>{ console.error(e); });
req.write(data); req.end();
