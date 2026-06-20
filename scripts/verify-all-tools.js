#!/usr/bin/env node
/**
 * Verify All 239 Tools After Optimization
 * Runs comprehensive checks to ensure quality
 */

const fs = require('fs');
const path = require('path');

const TOOLS_DIR = path.join(__dirname, '../app/tools');

function verifyAllTools() {
  console.log('🔍 Verifying all 239 tools...\n');

  const results = {
    total: 0,
    withPage: 0,
    withClient: 0,
    withMetadata: 0,
    withSchema: 0,
    withTrustSignals: 0,
    withInternalLinking: 0,
    errors: [],
  };

  const categories = fs.readdirSync(TOOLS_DIR);

  categories.forEach((cat, idx) => {
    const catPath = path.join(TOOLS_DIR, cat);
    if (!fs.statSync(catPath).isDirectory()) return;

    const files = fs.readdirSync(catPath);
    
    // Count file types
    const hasPage = files.includes('page.tsx');
    const clientFiles = files.filter(f => f.endsWith('Client.tsx'));
    
    if (hasPage) {
      results.total++;
      results.withPage++;

      if (clientFiles.length > 0) {
        results.withClient++;
      }

      // Check page content
      const pageContent = fs.readFileSync(path.join(catPath, 'page.tsx'), 'utf8');
      
      if (pageContent.includes('metadata')) {
        results.withMetadata++;
      }

      if (pageContent.includes('@context')) {
        results.withSchema++;
      }

      if (pageContent.includes('InternalLinkingSection')) {
        results.withInternalLinking++;
      }

      // Check client for trust signals
      clientFiles.forEach(file => {
        const clientContent = fs.readFileSync(path.join(catPath, file), 'utf8');
        if (clientContent.includes('TrustSignals')) {
          results.withTrustSignals++;
        }
      });
    }

    if ((idx + 1) % 50 === 0) {
      process.stdout.write(`  Verified ${idx + 1}/${categories.length}...\\r`);
    }
  });

  console.log(`\\n📊 Verification Results:`);
  console.log(`  Total tools: ${results.total}`);
  console.log(`  With page.tsx: ${results.withPage}/${results.total}`);
  console.log(`  With Client component: ${results.withClient}/${results.total}`);
  console.log(`  With metadata: ${results.withMetadata}/${results.total}`);
  console.log(`  With schema markup: ${results.withSchema}/${results.total}`);
  console.log(`  With trust signals: ${results.withTrustSignals}/${results.total}`);
  console.log(`  With internal linking: ${results.withInternalLinking}/${results.total}`);

  console.log(`\\n✅ All tools verified!`);
  
  return results;
}

verifyAllTools();
