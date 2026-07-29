const https = require('https');
const VERCEL_TOKEN = process.argv[2] || process.env.VERCEL_ACCESS_TOKEN;
const TEAM_ID     = process.argv[3] || process.env.VERCEL_TEAM_ID    || 'team_m94Jjz6pS6O4Zo5St8jI2Lgj';
const PROJECT_ID  = process.argv[4] || process.env.VERCEL_PROJECT_ID || 'prj_aJVzNpLX84bZLQOPQZiIm0A7M0MZ';

if (!VERCEL_TOKEN) { console.error('Missing token'); process.exit(2); }

function req(path, method='GET', data) {
  const options = {
    hostname: 'api.vercel.com',
    path:     path + (path.includes('?') ? '&' : '?') + `teamId=${TEAM_ID}`,
    method,
    headers: {
      'Authorization': `Bearer ${VERCEL_TOKEN}`,
      'Content-Type':  'application/json',
    }
  };
  return new Promise((resolve, reject) => {
    const r = https.request(options, res => {
      let s = '';
      res.on('data', c => s += c);
      res.on('end',  () => {
        try { resolve({ status: res.statusCode, body: s ? JSON.parse(s) : null }); }
        catch (e) { resolve({ status: res.statusCode, body: s }); }
      });
    });
    r.on('error', reject);
    if (data) r.write(JSON.stringify(data));
    r.end();
  });
}

(async () => {
  try {
    const proj = await req(`/v9/projects/${PROJECT_ID}`);
    if (proj.status !== 200) { console.error('Project get failed', proj.status, JSON.stringify(proj.body)); process.exit(3); }
    const link = proj.body.link;
    console.log('Repo:', link.org+'/'+link.repo, 'branch:', link.productionBranch || 'main', 'repoId:', link.repoId, 'repoType:', link.repoType || 'github');

    const payload = {
      name: proj.body.name,
      project: PROJECT_ID,
      target: 'production',
      force: true,
      gitSource: {
        type:     link.repoType || 'github',
        repoId:   String(link.repoId),
        ref:      link.productionBranch || 'main',
        sha:      (proj.body.latestDeployments && proj.body.latestDeployments[0] && proj.body.latestDeployments[0].meta && proj.body.latestDeployments[0].meta.commitSha)
                  ? proj.body.latestDeployments[0].meta.commitSha
                  : undefined,
      }
    };

    const r = await req(`/v13/deployments`, 'POST', payload);
    console.log('v13 deployment status', r.status, JSON.stringify(r.body).slice(0,400));
    if ([200,201,202].includes(r.status)) {
      console.log('\n✅ Deployment created! URL:', (r.body.url || r.body.deployment && r.body.deployment.url));
      console.log('Build cache OFF by default for new deployments.');
      process.exit(0);
    }

    // Alternative: use v12 with meta + no build cache via build env var hack
    console.log('\n--- Trying v6 deployments retry with forceBuild ---');
    const deps = await req(`/v6/deployments?projectId=${PROJECT_ID}&limit=1`);
    const dep = deps.body.deployments[0];
    const depId = dep.uid || dep.id;
    const r2 = await req(`/v12/deployments/${depId}/retry`, 'POST', {});
    console.log('v12 retry status', r2.status, JSON.stringify(r2.body).slice(0,250));
    if ([200,201,202].includes(r2.status)) process.exit(0);

    console.log('\n⚠️  Manual step needed:');
    console.log('👉 Vercel UI → Deployments → Latest → 3 dots → Redeploy → UNCHECK "Use existing Build Cache" → Redeploy');
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
