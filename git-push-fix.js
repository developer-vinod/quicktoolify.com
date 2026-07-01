const { execSync } = require('child_process');

try {
  console.log('=== Git Status ===');
  console.log(execSync('git status', { encoding: 'utf8' }));
  
  console.log('\n=== Adding changes ===');
  execSync('git add app/admin/page.tsx', { stdio: 'inherit' });
  
  console.log('\n=== Committing ===');
  execSync('git commit -m "Fix TS error: add missing excerpt field to BlogMeta"', { stdio: 'inherit' });
  
  console.log('\n=== Pushing ===');
  execSync('git push', { stdio: 'inherit' });
  
  console.log('\n✅ Done!');
} catch (e) {
  console.error('Error:', e.message);
  if (e.stdout) console.error('Output:', e.stdout.toString());
  if (e.stderr) console.error('Error output:', e.stderr.toString());
}
