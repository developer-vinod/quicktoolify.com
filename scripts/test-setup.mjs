#!/usr/bin/env node

/**
 * Test Script for QuickToolify Blog Generator
 * Validates setup and generates a sample blog
 */

import { generateBlogPost } from '../src/lib/blog-generator-qt.js';
import * as fs from 'fs';
import * as path from 'path';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(type, message) {
  const timestamp = new Date().toLocaleString();
  const prefix = {
    SUCCESS: `${colors.green}✓${colors.reset}`,
    ERROR: `${colors.red}✗${colors.reset}`,
    INFO: `${colors.blue}ℹ${colors.reset}`,
    WARN: `${colors.yellow}⚠${colors.reset}`,
  }[type] || '•';

  console.log(`[${timestamp}] ${prefix} ${message}`);
}

async function runTests() {
  console.log(`\n${colors.blue}═══════════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.blue}  QuickToolify Blog Generator - Setup Test${colors.reset}`);
  console.log(`${colors.blue}═══════════════════════════════════════════════════════${colors.reset}\n`);

  // Test 1: Check environment variables
  log('INFO', 'Test 1: Checking environment variables...');
  const requiredEnvs = ['GROQ_API_KEY', 'NEXT_PUBLIC_SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'];
  let envOk = true;

  for (const env of requiredEnvs) {
    if (process.env[env]) {
      log('SUCCESS', `${env} found`);
    } else {
      log('ERROR', `${env} NOT found - add to .env.local`);
      envOk = false;
    }
  }

  if (!envOk) {
    log('WARN', 'Skipping blog generation - missing environment variables');
    console.log(`\n${colors.yellow}Setup your .env.local file:${colors.reset}`);
    console.log('GROQ_API_KEY=your_key_here');
    console.log('NEXT_PUBLIC_SUPABASE_URL=your_url');
    console.log('SUPABASE_SERVICE_ROLE_KEY=your_key\n');
    process.exit(1);
  }

  // Test 2: Check directories
  log('INFO', 'Test 2: Checking directories...');
  const dirs = ['src/lib', 'content', 'content/blogs', 'logs'];

  for (const dir of dirs) {
    const fullPath = path.join(process.cwd(), dir);
    if (fs.existsSync(fullPath)) {
      log('SUCCESS', `Directory exists: ${dir}`);
    } else {
      try {
        fs.mkdirSync(fullPath, { recursive: true });
        log('SUCCESS', `Created directory: ${dir}`);
      } catch (err) {
        log('WARN', `Could not create ${dir}`);
      }
    }
  }

  // Test 3: Generate sample blog
  log('INFO', 'Test 3: Generating sample blog...');
  try {
    const blog = await generateBlogPost('How to use Image Background Remover - Beginner Guide');
    
    log('SUCCESS', 'Blog generated successfully!');
    console.log(`\n${colors.blue}Generated Blog Preview:${colors.reset}`);
    console.log(`Title: ${blog.title}`);
    console.log(`Slug: ${blog.slug}`);
    console.log(`Reading Time: ${blog.readingTime}`);
    console.log(`Tags: ${blog.tags.join(', ')}`);
    console.log(`Word Count: ${blog.content.split(' ').length} words`);
    console.log(`SEO Title: ${blog.seoTitle}`);
    console.log(`SEO Description: ${blog.seoDescription.slice(0, 100)}...`);
  } catch (err) {
    log('ERROR', `Blog generation failed: ${err.message}`);
    process.exit(1);
  }

  // Test 4: Check file save
  log('INFO', 'Test 4: Checking file save...');
  const blogsPath = path.join(process.cwd(), 'content', 'blogs');
  if (fs.existsSync(blogsPath)) {
    const files = fs.readdirSync(blogsPath);
    log('SUCCESS', `Blogs directory ready - found ${files.length} existing blogs`);
  }

  console.log(`\n${colors.green}═══════════════════════════════════════════════════════${colors.reset}`);
  console.log(`${colors.green}✓ All tests passed! Blog generator is ready.${colors.reset}`);
  console.log(`${colors.green}═══════════════════════════════════════════════════════${colors.reset}\n`);

  console.log(`${colors.blue}Next steps:${colors.reset}`);
  console.log('1. Run: npm run generate-blogs');
  console.log('2. View: content/blogs/*.mdx');
  console.log('3. Schedule: npm run daily-blog\n');
}

runTests().catch(err => {
  log('ERROR', `Test failed: ${err.message}`);
  console.error(err);
  process.exit(1);
});
