#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

/**
 * Fixes encoding issues by replacing Unicode replacement characters (U+FFFD, shown as '�')
 * with proper em-dashes (U+2013, shown as '–').
 * This handles files with broken encoding in metadata and descriptions.
 */

const appToolsDir = path.join(__dirname, 'app', 'tools');

function isTextFile(filePath) {
  return /\.(tsx?|jsx?|json|mjs)$/.test(filePath);
}

function walkDir(dir, callback) {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath, callback);
    } else if (isTextFile(fullPath)) {
      callback(fullPath);
    }
  });
}

let fixedCount = 0;
let filesProcessed = 0;

walkDir(appToolsDir, (filePath) => {
  filesProcessed++;
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalLength = content.length;
    
    // Replace replacement character U+FFFD with em-dash U+2013
    // The replacement character displays as '?' or '�' in the source
    content = content.replace(/\uFFFD/g, '–');
    
    if (content.length !== originalLength) {
      fs.writeFileSync(filePath, content, 'utf8');
      const replaced = originalLength - content.length;
      console.log(`✓ ${path.relative(__dirname, filePath)}: Fixed ${replaced} encoding issues`);
      fixedCount++;
    }
  } catch (err) {
    console.error(`✗ Error processing ${filePath}:`, err.message);
  }
});

console.log(`\n📊 Summary: Fixed ${fixedCount} files out of ${filesProcessed} processed.`);
