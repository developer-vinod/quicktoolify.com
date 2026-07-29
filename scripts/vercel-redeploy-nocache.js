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
    const deps = await req(`/v6/deployments?projectId=${PROJECT_ID}&limit=3`);
    if (deps.status !== 200) { console.error('List deps failed', deps.status, JSON.stringify(deps.body)); process.exit(3); }
    const dep = deps.body.deployments[0];
    const depId = dep.uid || dep.id;
    console.log('Latest dep:', depId, dep.state);

    // Try v12 retry (deployments) with noCache via force
    let r1 = await req(`/v12/deployments/${depId}/retry`, 'POST', { noCache: true, forceNewBuild: true });
    if ([200,201,202].includes(r1.status)) {
      console.log('✅ Redeploy (noCache) v12 triggered:', JSON.stringify(r1.body).slice(0,150));
      process.exit(0);
    }
    console.log('v12 retry status', r1.status, JSON.stringify(r1.body).slice(0,200));

    // Try v5 projects redeploy endpoint
    let r2 = await req(`/v1/projects/${PROJECT_ID}/deployments`, 'POST', { noCache: true });
    if ([200,201,202].includes(r2.status)) {
      console.log('✅ Project redeploy (v1) triggered:', JSON.stringify(r2.body).slice(0,200));
      process.exit(0);
    }
    console.log('v1 deployments status', r2.status, JSON.stringify(r2.body).slice(0,250));

    // Try fetching Git metadata to create a new deployment via git ref
    const proj = await req(`/v9/projects/${PROJECT_ID}`);
    if (proj.status === 200) {
      const repo = proj.body.link && proj.body.link.type === 'github' ? proj.body.link : null;
      if (repo) {
        console.log('Linked repo:', repo.org, repo.repo, 'ref:', proj.body.link.productionBranch || 'main');
        let r3 = await req(`/v13/deployments`, 'POST', {
          name: proj.body.name,
          project: PROJECT_ID,
          gitSource: { type: 'github', ref: proj.body.link.productionBranch || 'main', repoId: repo.repoId || undefined, org: repo.org, repo: repo.repo },
          target: 'production',
          noCache: true,
          force: true,
        });
        console.log('v13 deployment status', r3.status, JSON.stringify(r3.body).slice(0,300));
        if ([200,201,202].includes(r3.status)) process.exit(0);
      } else {
        console.log('Project link info:', proj.body.link ? proj.body.link.type : 'no link');
      }
    }

    console.log('\n⚠️  All API redeploy attempts non-200. ACTION NEEDED:');
    console.log('👉 Go to Vercel UI → Deployments → latest → 3 dots → Redeploy → UNCHECK "Use existing Build Cache" → Redeploy');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
