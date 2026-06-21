#!/usr/bin/env node
/**
 * VERCEL SETUP AUTOMATION SCRIPT
 * 
 * Usage:
 *   node scripts/setup-vercel-env.js
 * 
 * This script:
 * 1. Extracts all NEXT_PUBLIC_* variables from .env.local
 * 2. Creates formatted output for Vercel dashboard
 * 3. Generates curl commands for Vercel API (optional)
 */

const fs = require('fs');
const path = require('path');

// Read .env.local
const envPath = path.join(__dirname, '../.env.local');
if (!fs.existsSync(envPath)) {
  console.error('❌ .env.local not found!');
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {};

// Parse .env.local
envContent.split('\n').forEach(line => {
  line = line.trim();
  if (!line || line.startsWith('#')) return;
  
  const [key, ...valueParts] = line.split('=');
  const value = valueParts.join('=').replace(/^"|"$/g, '');
  
  if (key) {
    envVars[key.trim()] = value;
  }
});

// Separate public and private variables
const publicVars = Object.entries(envVars)
  .filter(([k]) => k.startsWith('NEXT_PUBLIC_'))
  .sort((a, b) => {
    // NEXT_PUBLIC_ENABLE_ADS first (most critical)
    if (a[0] === 'NEXT_PUBLIC_ENABLE_ADS') return -1;
    if (b[0] === 'NEXT_PUBLIC_ENABLE_ADS') return 1;
    return a[0].localeCompare(b[0]);
  });

const criticalVars = {
  'GROQ_API_KEY': envVars.GROQ_API_KEY,
  'GOOGLE_GEMINI_API_KEY': envVars.GOOGLE_GEMINI_API_KEY,
  'HF_TOKEN': envVars.HF_TOKEN,
  'CLOUDINARY_API_KEY': envVars.CLOUDINARY_API_KEY,
  'CLOUDINARY_API_SECRET': envVars.CLOUDINARY_API_SECRET,
  'CLOUDINARY_CLOUD_NAME': envVars.CLOUDINARY_CLOUD_NAME,
  'REMOVE_BG_API_KEY': envVars.REMOVE_BG_API_KEY,
  'SUPABASE_SERVICE_ROLE_KEY': envVars.SUPABASE_SERVICE_ROLE_KEY,
};

console.log('\n╔══════════════════════════════════════════════════════════════╗');
console.log('║         VERCEL ENVIRONMENT VARIABLES - FOR DASHBOARD        ║');
console.log('╚══════════════════════════════════════════════════════════════╝\n');

console.log('📌 PUBLIC VARIABLES (NEXT_PUBLIC_*)');
console.log('   Set Environment: Production\n');
publicVars.forEach(([key, value]) => {
  const isCritical = key === 'NEXT_PUBLIC_ENABLE_ADS' ? ' ⭐ CRITICAL' : '';
  console.log(`   NAME:  ${key}${isCritical}`);
  
  // Truncate long values for display
  const displayValue = value.length > 50 ? value.substring(0, 50) + '...' : value;
  console.log(`   VALUE: ${displayValue}`);
  console.log('   ─────────────────────────────────────────────────────────\n');
});

console.log('\n📌 PRIVATE VARIABLES (Server-only)');
console.log('   Set Environment: Production\n');
Object.entries(criticalVars)
  .filter(([_, v]) => v)
  .forEach(([key, value]) => {
    console.log(`   NAME:  ${key}`);
    const displayValue = value.length > 50 ? value.substring(0, 50) + '...' : value;
    console.log(`   VALUE: ${displayValue}`);
    console.log('   ─────────────────────────────────────────────────────────\n');
  });

console.log('\n✅ TOTAL VARIABLES TO ADD:');
console.log(`   - Public: ${publicVars.length}`);
console.log(`   - Private: ${Object.values(criticalVars).filter(v => v).length}`);
console.log(`   - TOTAL: ${publicVars.length + Object.values(criticalVars).filter(v => v).length}\n`);

console.log('📋 NEXT STEPS:');
console.log('   1. Open: https://vercel.com/dashboard');
console.log('   2. Select: quicktoolify.com');
console.log('   3. Go to: Settings → Environment Variables');
console.log('   4. Add each variable above by clicking "Add"');
console.log('   5. Set Environment to: Production');
console.log('   6. Click: Save');
console.log('   7. Go to: Deployments');
console.log('   8. Click redeploy button\n');

console.log('💡 TIP: Add NEXT_PUBLIC_ENABLE_ADS first (most critical for ads)\n');
