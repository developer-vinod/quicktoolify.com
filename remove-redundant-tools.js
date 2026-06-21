#!/usr/bin/env node
/**
 * Phase 1: Remove 39 Redundant/Heavy Tools
 * 
 * This script removes low-value, duplicate, or API-heavy tool directories
 * All removals are tracked and can be restored from git history
 * 
 * Usage: node remove-redundant-tools.js --confirm
 */

const fs = require('fs');
const path = require('path');

const TOOLS_DIR = path.join(__dirname, 'app/tools');

// 39 tools to remove (from TOOL-CONSOLIDATION-AUDIT.md)
const TOOLS_TO_REMOVE = [
  'countdown-timer-online',
  'qr-code-generator',
  'random-name-picker',
  'pdf-to-word-converter',
  'pdf-to-excel-converter',
  'pdf-to-image',
  'mp3-cutter-trimmer-online',
  'csv-to-json-converter-online',
  'csv-excel-converter',
  'text-summarizer-pro',
  'summary-generator',
  'video-to-mp3-advanced',
  'video-to-mp3-converter',
  'plagiarism-detector-pro',
  'number-base-converter',
  'random-team-generator',
  'random-string-generator',
  'epoch-converter',
  'audio-fade-effects',
  'ip-whois-lookup-advanced',
  'processing',
  'result',
  'ai-image-generator',
  'ai-photo-enhancer',
  'ai-landing-copy-generator',
  'screen-recording-tool',
  'video-reverser',
  'random-address-generator',
  'random-color-generator-palette',
  'file-metadata-extractor',
  'h1-tag-analyzer',
  'internal-link-analyzer',
  'canonical-url-checker',
  'robots-txt-generator',
  'schema-generator',
  'schema-validator',
  'graphql-tester',
  'jwt-decoder',
  'generate-sitemap-online'
];

// Redirect map: old URL -> new URL (for 301 redirects)
const REDIRECT_MAP = {
  'countdown-timer-online': 'countdown-timer',
  'qr-code-generator': 'qr-code-generator-free',
  'random-name-picker': 'random-name-generator',
  'pdf-to-word-converter': 'pdf-to-word',
  'pdf-to-excel-converter': 'pdf-to-excel',
  'pdf-to-image': 'pdf-to-jpg',
  'mp3-cutter-trimmer-online': 'audio-trimmer',
  'csv-to-json-converter-online': 'csv-to-json-converter',
  'csv-excel-converter': 'csv-to-json-converter',
  'text-summarizer-pro': 'ai-summarizer',
  'summary-generator': 'ai-summarizer',
  'video-to-mp3-advanced': 'video-to-mp3',
  'video-to-mp3-converter': 'video-to-mp3',
  'plagiarism-detector-pro': 'plagiarism-checker',
  'number-base-converter': 'unit-converter',
  'random-team-generator': 'random-name-generator',
  'random-string-generator': 'password-generator',
  'epoch-converter': 'unix-timestamp-converter',
  'audio-fade-effects': 'audio-effects',
  'ip-whois-lookup-advanced': 'ip-whois-lookup',
  'random-address-generator': 'random-name-generator',
  'random-color-generator-palette': 'random-color-generator',
  'file-metadata-extractor': 'file-hash-checker',
  'h1-tag-analyzer': 'meta-tag-analyzer',
  'internal-link-analyzer': 'link-extractor',
  'canonical-url-checker': 'url-status-batch-checker',
  'robots-txt-generator': 'schema-generator',
  'schema-validator': 'json-formatter',
  'graphql-tester': 'json-formatter',
  'jwt-decoder': 'base64-encoder',
  'generate-sitemap-online': 'schema-generator'
};

function removeDirRecursive(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return;
  }

  fs.readdirSync(dirPath).forEach((file) => {
    const filePath = path.join(dirPath, file);
    if (fs.lstatSync(filePath).isDirectory()) {
      removeDirRecursive(filePath);
    } else {
      fs.unlinkSync(filePath);
    }
  });

  fs.rmdirSync(dirPath);
}

function main() {
  const confirm = process.argv.includes('--confirm');

  console.log('\n🗑️  PHASE 1: Tool Removal Script');
  console.log('================================\n');

  console.log(`📋 Tools to remove: ${TOOLS_TO_REMOVE.length}`);
  console.log(`📊 Current tools directory: ${TOOLS_DIR}\n`);

  // Show what will be removed
  console.log('Tools (with redirects):\n');
  TOOLS_TO_REMOVE.forEach((tool) => {
    const redirect = REDIRECT_MAP[tool] || '[NO REDIRECT]';
    console.log(`  ❌ ${tool} → 🔄 ${redirect}`);
  });

  if (!confirm) {
    console.log('\n⚠️  DRY RUN MODE (no changes made)');
    console.log('To execute removal, run: node remove-redundant-tools.js --confirm\n');
    return;
  }

  console.log('\n✅ EXECUTING REMOVAL...\n');

  let removed = 0;
  let failed = 0;

  TOOLS_TO_REMOVE.forEach((tool) => {
    const toolPath = path.join(TOOLS_DIR, tool);

    try {
      if (fs.existsSync(toolPath)) {
        removeDirRecursive(toolPath);
        console.log(`✓ Removed: ${tool}`);
        removed++;
      } else {
        console.log(`⚠ Not found: ${tool}`);
      }
    } catch (error) {
      console.error(`✗ Error removing ${tool}: ${error.message}`);
      failed++;
    }
  });

  console.log(`\n📊 Removal Summary:`);
  console.log(`  ✓ Successfully removed: ${removed}`);
  console.log(`  ✗ Failed: ${failed}`);
  console.log(`  📝 Redirect map saved: REDIRECT_MAP object\n`);

  console.log('📌 Next steps:');
  console.log('  1. Create middleware 301 redirects (see create-redirects.ts)');
  console.log('  2. Update sitemap.xml to exclude removed tools');
  console.log('  3. Commit changes: git add . && git commit -m "Phase 1: Remove 39 redundant tools"');
  console.log('  4. Run: npm run build (verify no errors)\n');
}

// Export redirect map for middleware
if (require.main === module) {
  main();
}

module.exports = { TOOLS_TO_REMOVE, REDIRECT_MAP };
