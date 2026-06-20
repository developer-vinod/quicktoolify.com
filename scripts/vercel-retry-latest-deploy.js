const https = require('https');
const token = process.argv[2];
const projectId = process.argv[3];
if (!token || !projectId) { console.error('Usage: node vercel-retry-latest-deploy.js <TOKEN> <PROJECT_ID>'); process.exit(2); }
function req(path, method='GET', data){
  return new Promise((resolve,reject)=>{
    const options={hostname:'api.vercel.com', path, method, headers:{'Authorization':`Bearer ${token}`,'Content-Type':'application/json'}};
    const r = https.request(options, res=>{ let s=''; res.on('data',c=>s+=c); res.on('end',()=>{ try{resolve({status:res.statusCode, body: JSON.parse(s)});}catch(e){resolve({status:res.statusCode, body: s});}});});
    r.on('error', reject);
    if (data) r.write(JSON.stringify(data));
    r.end();
  });
}
(async ()=>{
  try{
    console.log('Listing deployments...');
    const list = await req(`/v13/deployments?projectId=${projectId}`);
    if (list.status!==200) return console.error('Failed to list deployments', list.status, list.body);
    const latest = (list.body || [])[0];
    if (!latest) return console.error('No deployments found');
    console.log('Latest deployment id:', latest.uid || latest.id);
    const id = latest.uid || latest.id || latest.deploymentId;
    const retry = await req(`/v13/deployments/${id}/retry`, 'POST');
    if (![200,201].includes(retry.status)) return console.error('Retry failed', retry.status, retry.body);
    console.log('Retry triggered:', retry.body);
  }catch(e){console.error('Error',e);} 
})();
