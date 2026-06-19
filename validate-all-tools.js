const fs = require('fs');
const path = require('path');

// Read categories.ts
const categoriesPath = path.join(__dirname, 'lib', 'categories.ts');
const categoriesContent = fs.readFileSync(categoriesPath, 'utf8');

// Extract all tools from categories
const toolRegex = /\{\s*name:\s*['"`]([^'"`]+)['"`],\s*slug:\s*['"`]([^'"`]+)['"`]/g;
const allTools = [];
let match;

while ((match = toolRegex.exec(categoriesContent)) !== null) {
  allTools.push({
    name: match[1],
    slug: match[2]
  });
}

// Check filesystem
const toolsDir = path.join(__dirname, 'app', 'tools');
const dirContents = fs.readdirSync(toolsDir);

// Filter only directories (tool slugs)
const existingToolSlugs = dirContents.filter(item => {
  const fullPath = path.join(toolsDir, item);
  return fs.statSync(fullPath).isDirectory();
});

console.log(`\n📊 COMPREHENSIVE TOOL VALIDATION REPORT\n`);
console.log(`${'='.repeat(60)}\n`);

// Validate each tool
const results = {
  valid: [],
  missingDir: [],
  missingPage: [],
  missingClient: [],
  issues: []
};

allTools.forEach((tool) => {
  const toolPath = path.join(toolsDir, tool.slug);
  const pagePath = path.join(toolPath, 'page.tsx');

  let issues = [];
  
  if (!fs.existsSync(toolPath)) {
    results.missingDir.push(tool.slug);
    issues.push('Missing directory');
  } else {
    if (!fs.existsSync(pagePath)) {
      results.missingPage.push(tool.slug);
      issues.push('Missing page.tsx');
    } else {
      // Check for any Client.tsx file
      const files = fs.readdirSync(toolPath);
      const hasClientFile = files.some(f => f.includes('Client') && f.endsWith('.tsx'));
      
      if (!hasClientFile) {
        results.missingClient.push(tool.slug);
        issues.push('No Client.tsx component found');
      }
    }
  }

  if (issues.length === 0) {
    results.valid.push(tool.slug);
  } else {
    results.issues.push({ slug: tool.slug, name: tool.name, issues });
  }
});

console.log(`✅ VALID TOOLS: ${results.valid.length}/239`);
console.log(`❌ MISSING DIRECTORIES: ${results.missingDir.length}`);
console.log(`❌ MISSING page.tsx: ${results.missingPage.length}`);
console.log(`❌ MISSING Client Component: ${results.missingClient.length}`);
console.log(`\n${'='.repeat(60)}\n`);

if (results.issues.length === 0) {
  console.log('✅ ALL 239 TOOLS ARE PROPERLY REGISTERED!\n');
} else {
  console.log(`⚠️  PROBLEMATIC TOOLS (${results.issues.length}):\n`);
  results.issues.slice(0, 20).forEach(issue => {
    console.log(`  ❌ ${issue.name} (${issue.slug})`);
    issue.issues.forEach(i => console.log(`     └─ ${i}`));
  });
  
  if (results.issues.length > 20) {
    console.log(`\n  ... and ${results.issues.length - 20} more issues\n`);
  }
}

// Check for orphaned directories
const orphaned = existingToolSlugs.filter(slug => 
  !allTools.some(t => t.slug === slug)
);

if (orphaned.length > 0) {
  console.log(`⚠️  ORPHANED DIRECTORIES (${orphaned.length}):\n`);
  orphaned.slice(0, 10).forEach(slug => console.log(`  • ${slug}`));
  if (orphaned.length > 10) {
    console.log(`  ... and ${orphaned.length - 10} more`);
  }
  console.log();
}

// Sample tools from each category for spot checking
console.log(`📋 SAMPLE TOOLS FOR MANUAL VERIFICATION:\n`);

const categoryRegex = /{\s*name:\s*['"`]([^'"`]+)['"`],[\s\S]*?tools:\s*\[([\s\S]*?)\]\s*},?/g;
let catMatch;
let sampleCount = 1;

while ((catMatch = categoryRegex.exec(categoriesContent)) !== null) {
  const catName = catMatch[1];
  const toolsSection = catMatch[2];
  
  // Extract first tool from this category
  const firstToolMatch = /slug:\s*['"`]([^'"`]+)['"`]/g.exec(toolsSection);
  if (firstToolMatch && sampleCount <= 10) {
    console.log(`  ${sampleCount}. ${catName} → ${firstToolMatch[1]}`);
    sampleCount++;
  }
}

console.log(`\n${'='.repeat(60)}\n`);
