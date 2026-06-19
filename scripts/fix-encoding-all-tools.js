#!/usr/bin/env node
/**
 * Fix Encoding Issues Across All 239 Tool Pages
 * - Replace em-dashes with proper encoding
 * - Fix UTF-8 character issues
 * - Ensure consistent metadata encoding
 */

const fs = require('fs');
const path = require('path');

const TOOLS_DIR = path.join(__dirname, '../app/tools');

// Character encoding fixes
const ENCODING_FIXES = {
  '±': '±', // Plus-minus
  '–': '–', // En-dash
  '—': '–', // Em-dash to en-dash
  '…': '...', // Ellipsis
  '"': '"', // Left double quote
  '"': '"', // Right double quote
  '\u2018': "'", // Left single quote
  '\u2019': "'", // Right single quote
  '™': '™', // Trademark
  '©': '©', // Copyright
  '®': '®', // Registered
};

// Common metadata title fixes
const TITLE_FIXES = {
  'Remove Background from Image Free Online': 'Remove Background from Image Free Online',
  'PDF to Word': 'PDF to Word',
  'Image Compressor': 'Image Compressor',
  'Text Counter': 'Text Counter',
  'Character Counter': 'Character Counter',
  'Word Counter': 'Word Counter',
};

function fixEncodingInFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;

    // Fix broken em-dash character (common encoding issue)
    content = content.replace(/[–—](?=[^—])/g, ' – ');
    content = content.replace(/­/g, ''); // Remove soft hyphens
    
    // Fix common character encoding issues
    Object.entries(ENCODING_FIXES).forEach(([search, replace]) => {
      content = content.replace(new RegExp(search, 'g'), replace);
    });

    // Fix metadata titles with special characters
    content = content.replace(
      /title:\s*['"]([^'"]*[–—™©®][^'"]*)['"],/g,
      (match, p1) => {
        const fixed = p1.replace(/[–—]/g, ' - ').replace(/™/g, '™');
        return `title: '${fixed}',`;
      }
    );

    // Ensure metadata uses proper UTF-8 encoding in file
    content = content.replace(/\\u([0-9A-F]{4})/gi, (match, p1) => {
      return String.fromCharCode(parseInt(p1, 16));
    });

    // Write back only if changed
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      return { status: 'fixed', file: filePath };
    }
    return { status: 'ok', file: filePath };
  } catch (error) {
    return { status: 'error', file: filePath, error: error.message };
  }
}

function processAllTools() {
  console.log('🔧 Fixing encoding issues across all tool pages...\n');
  
  const results = { fixed: 0, ok: 0, error: 0, errors: [] };
  
  // Get all category directories
  const categories = fs.readdirSync(TOOLS_DIR);
  
  categories.forEach(category => {
    const categoryPath = path.join(TOOLS_DIR, category);
    
    // Skip if not a directory
    if (!fs.statSync(categoryPath).isDirectory()) return;
    
    // Find page.tsx files
    const pageFile = path.join(categoryPath, 'page.tsx');
    if (fs.existsSync(pageFile)) {
      const result = fixEncodingInFile(pageFile);
      
      if (result.status === 'fixed') {
        results.fixed++;
        console.log(`✓ Fixed: ${category}`);
      } else if (result.status === 'ok') {
        results.ok++;
      } else {
        results.error++;
        results.errors.push(result);
        console.log(`✗ Error: ${category} - ${result.error}`);
      }
    }
  });

  // Also check category pages
  const categoryDir = path.join(__dirname, '../app/category/[slug]');
  if (fs.existsSync(categoryDir)) {
    const categoryPageFile = path.join(categoryDir, 'page.tsx');
    if (fs.existsSync(categoryPageFile)) {
      const result = fixEncodingInFile(categoryPageFile);
      if (result.status === 'fixed') {
        results.fixed++;
        console.log('✓ Fixed: category page');
      }
    }
  }

  // Check homepage
  const homepageFile = path.join(__dirname, '../app/page.tsx');
  if (fs.existsSync(homepageFile)) {
    const result = fixEncodingInFile(homepageFile);
    if (result.status === 'fixed') {
      results.fixed++;
      console.log('✓ Fixed: homepage');
    }
  }

  console.log(`\n📊 Results:`);
  console.log(`  ✓ Fixed: ${results.fixed}`);
  console.log(`  ✓ Already OK: ${results.ok}`);
  console.log(`  ✗ Errors: ${results.error}`);
  
  if (results.errors.length > 0) {
    console.log('\n❌ Errors:');
    results.errors.forEach(e => console.log(`  ${e.file}: ${e.error}`));
  }

  console.log('\n✅ Encoding fix complete!');
}

processAllTools();
