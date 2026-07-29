const https = require('https');
const VERCEL_TOKEN     = process.argv[2] || process.env.VERCEL_ACCESS_TOKEN;
const TEAM_ID          = process.argv[3] || process.env.VERCEL_TEAM_ID    || 'team_m94Jjz6pS6O4Zo5St8jI2Lgj';
const PROJECT_ID       = process.argv[4] || process.env.VERCEL_PROJECT_ID || 'prj_aJVzNpLX84bZLQOPQZiIm0A7M0MZ';

if (!VERCEL_TOKEN) {
  console.error('❌ Usage: node scripts/vercel-master-setup.js <VERCEL_TOKEN> [TEAM_ID] [PROJECT_ID]');
  process.exit(2);
}

const TARGETS = ['production', 'preview', 'development'];

const ENV_VARS_TO_DELETE = [
  'BLOGGER_CLIENT_ID',
  'YOUTUBE_CLIENT_ID',
  'YOUTUBE_CLIENT_SECRET',
  'MASTODON_INSTANCE',
  'MASTODON_ACCESS_TOKEN',
];

const ENV_VARS_TO_ADD = [
  { key: 'BLOGGER_CLIENT_ID',        value: '664366166196-3tc0qp275840ojsmppia6tnqmf2cp2ng.apps.googleusercontent.com' },
  { key: 'BLOGGER_CLIENT_SECRET',    value: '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' },
  { key: 'BLOGGER_REFRESH_TOKEN',    value: '1//05HaEJRaY_LTbCgYIARAAGAUSNwF-L9IrWL9i8NV4rhbdj-FiwNQudA_m8v2wO9yAEKDLrop3lVkdEPqLDDtnQJwTnSUCZT3VeCU' },
  { key: 'YOUTUBE_CLIENT_ID',        value: '664366166196-3tc0qp275840ojsmppia6tnqmf2cp2ng.apps.googleusercontent.com' },
  { key: 'YOUTUBE_CLIENT_SECRET',    value: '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' },
  { key: 'TUMBLR_CONSUMER_KEY',      value: 'gXwudPll9C41DPqEMZWBN0biV67dCKF2c1LF5tY4633eglh9KW' },
  { key: 'TUMBLR_CONSUMER_SECRET',   value: 'YD46jlYkPZqEOgZUtlL3YSzqvniSEWcbLdc5UTTBEV4UvcFQq' },
  { key: 'TUMBLR_ACCESS_TOKEN',      value: 'sW8bhje01KdnbrtDhzmlxjJpJauzVCVMpZyrast4uKRJ925gv1G7' },
  { key: 'TUMBLR_ACCESS_SECRET',     value: 'EwyErrZ_n4Gx39HTiygIjMEu5DKe1FyFocXqjcNO99PjTKqkkkNB' },
  { key: 'TUMBLR_BLOG_NAME',         value: 'mellowcuratorriddle' },
  { key: 'SUBSTACK_PUBLICATION_URL', value: 'https://quicktoolifyfreeaitools.substack.com' },
  { key: 'SUBSTACK_API_KEY',         value: 's%3AGuQgPinrgaS3rwkKCcM_E4Qo5Xbknpax.zy2XfIXenH%2FE1hoGBA30v2O0EuEeKYkE5u1BxMncdPc' },
  { key: 'VERCEL_ACCESS_TOKEN',      value: VERCEL_TOKEN },
];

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
    console.log(`\n🔧 Vercel Master Setup — Project ID: ${PROJECT_ID}, Team: ${TEAM_ID}\n`);

    // 1. List existing env vars
    console.log('📋 Listing existing env vars...');
    const list = await req(`/v10/projects/${PROJECT_ID}/env`);
    if (list.status !== 200) { console.error('❌ Failed to list env vars:', list.status, JSON.stringify(list.body, null, 2)); process.exit(3); }
    const existing = (list.body || {}).envs || [];
    console.log(`   Found ${existing.length} existing env vars\n`);

    // 2. Delete specified vars (all instances across targets/keys)
    for (const k of ENV_VARS_TO_DELETE) {
      const matches = existing.filter(e => e.key === k);
      if (matches.length === 0) { console.log(`   ⏭  ${k} — nothing to delete`); continue; }
      for (const m of matches) {
        const del = await req(`/v9/projects/${PROJECT_ID}/env/${m.id}`, 'DELETE');
        const ok  = [200, 202, 204, 201].includes(del.status);
        console.log(`   ${ok ? '🗑 ' : '❌'} Deleted ${k} (id=${m.id}) [${m.target.join(',')}] — status ${del.status}${!ok ? ' ' + JSON.stringify(del.body).slice(0,120) : ''}`);
      }
    }
    console.log('');

    // Also delete MASTODON_INSTANCE / MASTODON_ACCESS_TOKEN if present regardless
    for (const m of existing) {
      if (m.key === 'MASTODON_INSTANCE' || m.key === 'MASTODON_ACCESS_TOKEN') {
        const del = await req(`/v9/projects/${PROJECT_ID}/env/${m.id}`, 'DELETE');
        console.log(`   🗑  Deleted ${m.key} (Mastodon suspended) — status ${del.status}`);
      }
    }

    // 3. Add new vars (upsert: delete existing first, then add)
    console.log('\n➕ Adding new env vars (upsert mode)...\n');
    for (const { key, value } of ENV_VARS_TO_ADD) {
      // Delete existing first if any (to avoid duplicates)
      const dupes = existing.filter(e => e.key === key && !ENV_VARS_TO_DELETE.includes(key));
      for (const d of dupes) {
        await req(`/v9/projects/${PROJECT_ID}/env/${d.id}`, 'DELETE');
      }
      // Add new
      const add = await req(`/v9/projects/${PROJECT_ID}/env`, 'POST', {
        key, value,
        target: TARGETS,
        type:   'plain',
      });
      const ok = [200, 201].includes(add.status);
      console.log(`   ${ok ? '✅' : '❌'} ${key}=${value.slice(0,18)}...${ok ? ' added' : ' FAILED ' + add.status + ' ' + JSON.stringify(add.body).slice(0,120)}`);
      if (!ok) process.exitCode = 5;
    }

    // 4. Trigger redeploy (retry latest) WITHOUT build cache
    console.log('\n🚀 Fetching deployments for redeploy (no-cache)...');
    const deps = await req(`/v6/deployments?projectId=${PROJECT_ID}&limit=5`);
    if (deps.status !== 200) { console.error('❌ Failed to list deployments:', deps.status, JSON.stringify(deps.body).slice(0,200)); process.exit(4); }
    const dep = (deps.body || {}).deployments && deps.body.deployments[0];
    if (!dep) { console.log('⚠️  No deployments found. Changes applied. Please manually redeploy from Vercel UI — use NO CACHE option!'); process.exit(0); }
    const depId = dep.uid || dep.id;
    console.log(`   Latest deployment: ${depId} — ${dep.state || dep.status}`);

    const retry = await req(`/v13/deployments/${depId}/retry`, 'POST', {
      forceBuild: true,
      noCache:    true,  // ⚠️ Disable build cache
    });
    const rok = [200, 201, 202].includes(retry.status);
    console.log(`\n${rok ? '✅ Redeploy triggered (no-cache!) — check Vercel UI for build logs. https://vercel.com/'+TEAM_ID.replace('team_','')+'/quicktoolify-com/deployments' : '❌ Redeploy FAILED status '+retry.status+' '+JSON.stringify(retry.body).slice(0,200)}`);
    if (!rok) process.exitCode = 6;

    console.log('\n🎉 DONE! Next: wait 2-3 min for build, then open:\n    🔗 https://www.quicktoolify.com/api/admin/youtube-auth (YouTube OAuth)\n    🔗 https://www.quicktoolify.com/qt-controller (test publish)\n');

  } catch (e) {
    console.error('💥 Unhandled error:', e);
    process.exit(1);
  }
})();
