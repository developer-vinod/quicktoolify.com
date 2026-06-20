const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TOOLS_DIR = path.join(ROOT, 'app/tools');
const ENCODING = 'utf8';

// Track pages with issues
const report = {
  totalTools: 0,
  toolsWithoutAds: [],
  toolsWithPartialAds: [],
  toolsWithAllAds: [],
  categoryPages: {},
  homepage: {},
  issues: [],
};

// Ad components to check for
const AD_COMPONENTS = [
  'ToolAdSlots',
  'GlobalAds',
  'StickySkyscraper',
  'PreFooterAd',
  'SimpleAdSlots',
];

const AD_TYPES = ['728x90', '300x250', '160x600', 'native', 'social', 'vignette'];

function scanToolPages() {
  const toolDirs = fs.readdirSync(TOOLS_DIR, { withFileTypes: true })
    .filter(e => e.isDirectory());

  report.totalTools = toolDirs.length;

  toolDirs.forEach(dir => {
    const toolPath = path.join(TOOLS_DIR, dir.name);
    const pagePath = path.join(toolPath, 'page.tsx');

    if (!fs.existsSync(pagePath)) {
      report.issues.push(`Missing page.tsx in ${dir.name}`);
      return;
    }

    try {
      const content = fs.readFileSync(pagePath, ENCODING);
      const hasAds = AD_COMPONENTS.some(comp => content.includes(comp));
      const adTypesFound = AD_TYPES.filter(type => content.includes(`'${type}'`) || content.includes(`"${type}"`));

      if (!hasAds) {
        report.toolsWithoutAds.push(dir.name);
      } else if (adTypesFound.length < 2) {
        report.toolsWithPartialAds.push({
          tool: dir.name,
          adTypes: adTypesFound,
        });
      } else {
        report.toolsWithAllAds.push(dir.name);
      }
    } catch (err) {
      report.issues.push(`Error scanning ${dir.name}: ${err.message}`);
    }
  });
}

function scanCategoryPages() {
  const categoryDir = path.join(ROOT, 'app/category');
  if (!fs.existsSync(categoryDir)) return;

  const categories = fs.readdirSync(categoryDir, { withFileTypes: true })
    .filter(e => e.isDirectory());

  categories.forEach(cat => {
    const pagePath = path.join(categoryDir, cat.name, 'page.tsx');
    if (fs.existsSync(pagePath)) {
      try {
        const content = fs.readFileSync(pagePath, ENCODING);
        const hasAds = AD_COMPONENTS.some(comp => content.includes(comp));
        report.categoryPages[cat.name] = hasAds ? 'OK' : 'MISSING_ADS';
      } catch (err) {
        report.categoryPages[cat.name] = `ERROR: ${err.message}`;
      }
    }
  });
}

function scanHomepage() {
  const pagePath = path.join(ROOT, 'app/page.tsx');
  if (fs.existsSync(pagePath)) {
    try {
      const content = fs.readFileSync(pagePath, ENCODING);
      const hasAds = AD_COMPONENTS.some(comp => content.includes(comp));
      report.homepage.status = hasAds ? 'OK' : 'MISSING_ADS';
      report.homepage.path = pagePath;
    } catch (err) {
      report.homepage.status = `ERROR: ${err.message}`;
    }
  }
}

function printReport() {
  console.log('\n' + '='.repeat(70));
  console.log('AD AUDIT REPORT');
  console.log('='.repeat(70));

  console.log(`\n📊 TOOL PAGES SUMMARY (Total: ${report.totalTools})`);
  console.log(`  ✅ With All Ads: ${report.toolsWithAllAds.length}`);
  console.log(`  ⚠️  Partial Ads: ${report.toolsWithPartialAds.length}`);
  console.log(`  ❌ Missing Ads: ${report.toolsWithoutAds.length}`);

  if (report.toolsWithoutAds.length > 0) {
    console.log(`\n❌ Tools WITHOUT ANY ADS (${report.toolsWithoutAds.length}):`);
    report.toolsWithoutAds.slice(0, 10).forEach(t => console.log(`   - ${t}`));
    if (report.toolsWithoutAds.length > 10) {
      console.log(`   ... and ${report.toolsWithoutAds.length - 10} more`);
    }
  }

  if (report.toolsWithPartialAds.length > 0) {
    console.log(`\n⚠️  Tools WITH PARTIAL ADS (${report.toolsWithPartialAds.length}):`);
    report.toolsWithPartialAds.slice(0, 5).forEach(t => {
      console.log(`   - ${t.tool}: ${t.adTypes.join(', ')}`);
    });
    if (report.toolsWithPartialAds.length > 5) {
      console.log(`   ... and ${report.toolsWithPartialAds.length - 5} more`);
    }
  }

  console.log(`\n📂 CATEGORY PAGES:`);
  Object.entries(report.categoryPages).forEach(([cat, status]) => {
    const icon = status === 'OK' ? '✅' : '❌';
    console.log(`   ${icon} ${cat}: ${status}`);
  });

  console.log(`\n🏠 HOMEPAGE:`);
  console.log(`   ${report.homepage.status === 'OK' ? '✅' : '❌'} ${report.homepage.status}`);

  if (report.issues.length > 0) {
    console.log(`\n⚠️  ISSUES (${report.issues.length}):`);
    report.issues.slice(0, 5).forEach(issue => console.log(`   - ${issue}`));
    if (report.issues.length > 5) {
      console.log(`   ... and ${report.issues.length - 5} more`);
    }
  }

  console.log('\n' + '='.repeat(70));
  console.log('RECOMMENDATIONS:');
  console.log('='.repeat(70));
  console.log(`
1. Update all tool pages to include ToolAdSlots components
2. Ensure environment variables are set:
   - NEXT_PUBLIC_AD_PROVIDER=verticallysaturate
   - NEXT_PUBLIC_ENABLE_ADS=true
3. Add Vignette Banner ads (n6wxm.com) for better monetization
4. Add In-Page Push ads (nap5k.com) for higher CPM
5. Test hard refresh (Ctrl+Shift+R) to verify ads load
6. Check browser console for ad script errors
`);
  console.log('='.repeat(70) + '\n');
}

// Run audit
console.log('🔍 Scanning tool pages...');
scanToolPages();
console.log('📂 Scanning category pages...');
scanCategoryPages();
console.log('🏠 Scanning homepage...');
scanHomepage();
printReport();

// Save report to file
fs.writeFileSync(
  path.join(ROOT, 'ad-audit-report.json'),
  JSON.stringify(report, null, 2),
  ENCODING
);
console.log('📋 Full report saved to: ad-audit-report.json');
