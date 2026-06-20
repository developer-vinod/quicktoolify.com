const https = require('https');
const token = process.argv[2];
const projectName = process.argv[3];
const key = process.argv[4];
const value = process.argv[5];
if (!token || !projectName || !key || !value) {
  console.error('Usage: node vercel-set-env-and-redeploy.js <TOKEN> <PROJECT_NAME> <KEY> <VALUE>');
  process.exit(2);
}
function req(path, method='GET', data) {
  const options = {
    hostname: 'api.vercel.com',
    path,
    method,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  };
  return new Promise((resolve,reject)=>{
    const req = https.request(options, res=>{
      let s=''; res.on('data',c=>s+=c);
      res.on('end', ()=>{
        try { const j = s ? JSON.parse(s) : null; resolve({status: res.statusCode, body: j}); } catch(e) { resolve({status: res.statusCode, body: s}); }
      });
    });
    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}
(async ()=>{
  try{
    console.log('Listing projects...');
    const list = await req('/v1/projects');
    if (list.status!==200) return console.error('Failed to list projects', list.status, list.body);
    const proj = (list.body || []).find(p=>p.name===projectName || p.alias===projectName || p.slug===projectName);
    if (!proj) return console.error('Project not found. Available projects:', (list.body||[]).map(p=>p.name).slice(0,50));
    const projectId = proj.id || proj.uid || proj.projectId || proj.projectId;
    console.log('Found project:', proj.name, 'id=', projectId);

    console.log('Adding environment variable...');
    const add = await req(`/v9/projects/${projectId}/env`, 'POST', {key, value, target: ['production']});
    if (![200,201].includes(add.status)) return console.error('Add env failed', add.status, add.body);
    console.log('Env added:', add.body);

    // Try to find latest deployment and trigger redeploy via retry
    console.log('Fetching deployments...');
    const deps = await req(`/v13/deployments?projectId=${projectId}`);
    if (deps.status!==200) return console.error('Failed to list deployments', deps.status, deps.body);
    const latest = (deps.body || [])[0];
    if (!latest) return console.log('No deployments found to redeploy. Changes applied; please redeploy from Vercel console.');
    console.log('Retrying deployment:', latest.uid || latest.id || latest.deploymentId || latest.name);
    const retry = await req(`/v13/deployments/${latest.uid || latest.id}/retry`, 'POST');
    if (![200,201].includes(retry.status)) return console.error('Retry failed', retry.status, retry.body);
    console.log('Redeploy triggered:', retry.body);
  }catch(e){console.error('Error',e); process.exit(1);} 
})();
