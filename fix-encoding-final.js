const fs = require('fs');
const path = require('path');

let fixed = 0, errors = 0, ok = 0;

function fixFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // Fix em-dashes and special chars
    content = content.replace(/–/g, '–');  // Normalize en-dash
    content = content.replace(/—/g, '—');  // Normalize em-dash
    content = content.replace(/\u2013/g, '–'); // en dash
    content = content.replace(/\u2014/g, '—'); // em dash
    
    // Fix smart quotes
    content = content.replace(/"/g, '"'); // Left double quote
    content = content.replace(/"/g, '"'); // Right double quote
    content = content.replace(/'/g, "'"); // Left single quote
    content = content.replace(/'/g, "'"); // Right single quote
    
    // Fix special chars
    content = content.replace(/©/g, '©');
    content = content.replace(/®/g, '®');
    content = content.replace(/™/g, '™');
    
    // Ensure UTF-8 encoding
    const buffer = Buffer.from(content, 'utf8');
    
    if (content !== original) {
      fs.writeFileSync(filePath, buffer, 'utf8');
      fixed++;
    } else {
      ok++;
    }
  } catch (err) {
    errors++;
  }
}

// Fix homepage
fixFile('app/page.tsx');

// Fix category pages
try {
  const categories = fs.readdirSync('app/category/[slug]');
  categories.forEach(f => {
    if (f.endsWith('.tsx')) fixFile(path.join('app/category/[slug]', f));
  });
} catch (e) {}

// Fix all tool pages
try {
  const toolsDir = 'app/tools';
  const toolDirs = fs.readdirSync(toolsDir).filter(f => 
    fs.statSync(path.join(toolsDir, f)).isDirectory()
  );
  toolDirs.forEach(toolDir => {
    const pagePath = path.join(toolsDir, toolDir, 'page.tsx');
    if (fs.existsSync(pagePath)) fixFile(pagePath);
  });
} catch (e) {}

console.log(`✅ Encoding Fixed: ${fixed} files`);
console.log(`✅ Already OK: ${ok} files`);
console.log(`❌ Errors: ${errors} files`);
