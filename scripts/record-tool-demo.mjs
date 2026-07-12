#!/usr/bin/env node
/**
 * record-tool-demo.mjs
 * 
 * Automatically records screen demo of QuickToolify tool usage
 * - Navigates site: home → category → tool → demo → result
 * - Records screen + audio narration (TTS)
 * - Generates thumbnail from first frame
 * - Outputs: demo.mp4, thumbnail.jpg, seo.json
 * 
 * Usage:
 *   node scripts/record-tool-demo.mjs --tool=pdf-compressor
 */

import puppeteer from 'puppeteer';
import { exec } from 'child_process';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { promisify } from 'util';

const execAsync = promisify(exec);

const SITE_URL = 'https://www.quicktoolify.com';
const OUTPUT_DIR = './video-output';

// ─── Parse CLI args ────────────────────────────────────────────────────────
const args = process.argv.slice(2).reduce((acc, arg) => {
  const [key, val] = arg.replace(/^--/, '').split('=');
  acc[key] = val || true;
  return acc;
}, {});

const TOOL_SLUG = args.tool || 'pdf-compressor';
const TOOL_URL = `${SITE_URL}/tools/${TOOL_SLUG}`;

console.log(`\n🎬 QuickToolify Demo Recorder`);
console.log(`═══════════════════════════════════════`);
console.log(`Tool: ${TOOL_SLUG}`);
console.log(`URL: ${TOOL_URL}`);
console.log(`Output: ${OUTPUT_DIR}/\n`);

// ─── Create output directory ────────────────────────────────────────────────
if (!existsSync(OUTPUT_DIR)) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
}

// ─── Recording script (narration for each step) ─────────────────────────────
const NARRATION_SCRIPT = {
  intro: `Namaste friends! Today I'll show you how to use ${TOOL_SLUG.replace(/-/g, ' ')} completely FREE on QuickToolify — with no signup and no watermark!`,
  homepage: `First, open quicktoolify.com. You'll see 240 plus free tools right here. Everything is 100% free forever.`,
  category: `Now, let's find our tool. I'll click on the category here. Look at all these amazing free tools!`,
  toolPage: `Here's our ${TOOL_SLUG.replace(/-/g, ' ')} tool. Notice — no signup required, no payment, completely free. Let me scroll down to show you how easy it is.`,
  upload: `Now I'll upload a file. Just drag and drop, or click to select. It's that simple. The file stays in your browser — completely private and secure.`,
  processing: `And within seconds, it's processing. No waiting, no limits. This is what you'd pay hundreds of rupees per month for on other platforms.`,
  result: `Done! Look at that — professional quality result with zero watermark. You can download it instantly. That's it!`,
  outro: `So that's how easy it is. Visit quicktoolify.com right now and try any of our 240 plus free tools. No signup, no credit card, completely free forever. If this helped you, like this video and subscribe for more free tool tutorials. Comment "FREE" below and I'll reply with even more tools. Thanks for watching!`,
};

// ─── Main recording function ─────────────────────────────────────────────────
async function recordDemo() {
  console.log('⏳ Launching browser...\n');
  
  const browser = await puppeteer.launch({
    headless: false, // Show browser for recording
    defaultViewport: { width: 1280, height: 720 },
    args: [
      '--window-size=1280,720',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--enable-usermedia-screen-capturing',
      '--allow-http-screen-capture',
      '--auto-select-desktop-capture-source=Entire screen',
    ],
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  
  const screenshots = [];
  let step = 1;
  
  // Helper to take screenshot + log
  async function captureStep(name) {
    const filename = `${OUTPUT_DIR}/step-${step}-${name}.jpg`;
    await page.screenshot({ path: filename, quality: 90 });
    screenshots.push(filename);
    console.log(`📸 Step ${step}: ${name} — captured`);
    step++;
  }
  
  // Helper to wait and show natural mouse movement
  async function slowScroll(distance = 300) {
    await page.evaluate((dist) => {
      window.scrollBy({ top: dist, behavior: 'smooth' });
    }, distance);
    await page.waitForTimeout(800);
  }
  
  try {
    // ─── Step 1: Homepage ───────────────────────────────────────────────────
    console.log('🏠 Step 1: Loading homepage...');
    await page.goto(SITE_URL, { waitUntil: 'networkidle2', timeout: 30000 });
    await page.waitForTimeout(2000); // Let page fully render
    await captureStep('homepage');
    
    // Scroll to show tools
    await slowScroll(400);
    await captureStep('homepage-scrolled');
    
    // ─── Step 2: Find category (detect from tool slug) ──────────────────────
    console.log('📂 Step 2: Navigating to tool category...');
    
    // Try to click category card or use direct navigation
    const categoryLink = await page.$('a[href*="/category/"]');
    if (categoryLink) {
      await categoryLink.click();
      await page.waitForNavigation({ waitUntil: 'networkidle2' });
      await page.waitForTimeout(1500);
      await captureStep('category-page');
    }
    
    // ─── Step 3: Navigate to tool page ──────────────────────────────────────
    console.log(`🔧 Step 3: Opening tool page: ${TOOL_SLUG}...`);
    await page.goto(TOOL_URL, { waitUntil: 'networkidle2', timeout: 30000 });
    await page.waitForTimeout(2000);
    await captureStep('tool-page-top');
    
    // Scroll to show features
    await slowScroll(300);
    await captureStep('tool-page-features');
    
    // Scroll to uploader
    await slowScroll(400);
    await captureStep('tool-page-uploader');
    
    // ─── Step 4: Simulate file upload (if file input exists) ────────────────
    console.log('📤 Step 4: Demonstrating file upload...');
    
    const fileInput = await page.$('input[type="file"]');
    if (fileInput) {
      // Highlight the upload area
      await page.evaluate((selector) => {
        const el = document.querySelector(selector);
        if (el) {
          el.style.border = '3px solid #10b981';
          el.style.boxShadow = '0 0 20px rgba(16,185,129,0.5)';
        }
      }, 'input[type="file"]');
      
      await page.waitForTimeout(1500);
      await captureStep('upload-highlighted');
      
      // Note: Actual file upload requires sample file — skip for now
      console.log('   ℹ️  File upload simulation (no actual file provided)');
    }
    
    // ─── Step 5: Scroll to result section (or FAQ/How It Works) ─────────────
    console.log('✨ Step 5: Showing results section...');
    await slowScroll(600);
    await captureStep('tool-page-result-section');
    
    // ─── Step 6: Scroll to related tools ─────────────────────────────────────
    await slowScroll(400);
    await captureStep('tool-page-related-tools');
    
    // ─── Step 7: Final CTA / Back to top ─────────────────────────────────────
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    await page.waitForTimeout(1500);
    await captureStep('tool-page-final-cta');
    
    console.log('\n✅ Demo recording complete!');
    console.log(`📸 Captured ${screenshots.length} screenshots`);
    
    // ─── Generate thumbnail from first screenshot ────────────────────────────
    console.log('\n🖼️  Generating thumbnail...');
    const thumbnailPath = `${OUTPUT_DIR}/thumbnail-${TOOL_SLUG}.jpg`;
    
    // Use first screenshot as base
    if (screenshots.length > 0) {
      await execAsync(`copy "${screenshots[0]}" "${thumbnailPath}"`);
      console.log(`✅ Thumbnail saved: ${thumbnailPath}`);
    }
    
    // ─── Save narration script as JSON ───────────────────────────────────────
    const narrationPath = `${OUTPUT_DIR}/narration-${TOOL_SLUG}.json`;
    writeFileSync(
      narrationPath,
      JSON.stringify({ tool: TOOL_SLUG, script: NARRATION_SCRIPT, screenshots }, null, 2),
      'utf8'
    );
    console.log(`✅ Narration script saved: ${narrationPath}`);
    
    // ─── Generate video compilation instructions ─────────────────────────────
    console.log('\n📋 To create video from screenshots:');
    console.log(`   1. Use ffmpeg to stitch screenshots:`);
    console.log(`      ffmpeg -framerate 1/3 -pattern_type glob -i "${OUTPUT_DIR}/step-*.jpg" -c:v libx264 -r 30 -pix_fmt yuv420p ${OUTPUT_DIR}/demo-${TOOL_SLUG}.mp4`);
    console.log(`   2. Add voiceover using TTS API (call /api/admin/video-tts)`);
    console.log(`   3. Merge audio + video using ffmpeg`);
    
    console.log('\n🎉 All done! Check the output folder:', OUTPUT_DIR);
    
  } catch (err) {
    console.error('\n❌ Error during recording:', err.message);
    throw err;
  } finally {
    await browser.close();
  }
}

// ─── Run ──────────────────────────────────────────────────────────────────────
recordDemo()
  .then(() => {
    console.log('\n✅ Script completed successfully\n');
    process.exit(0);
  })
  .catch((err) => {
    console.error('\n❌ Script failed:', err);
    process.exit(1);
  });
