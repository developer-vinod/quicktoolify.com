const fs = require('fs');
const path = require('path');

const batch1Tools = [
  {
    slug: 'text-summarizer-pro',
    name: 'Text Summarizer Pro',
    category: 'text-tools',
    desc: 'Summarize text with adjustable compression ratio. Create concise summaries.',
  },
  {
    slug: 'grammar-checker-pro',
    name: 'Grammar Checker Pro',
    category: 'text-tools',
    desc: 'Advanced grammar and style checking with detailed suggestions.',
  },
  {
    slug: 'schema-validator',
    name: 'Schema Validator',
    category: 'seo-tools',
    desc: 'Validate JSON-LD schema markup for SEO compliance.',
  },
  {
    slug: 'meta-tags-extractor',
    name: 'Meta Tags Extractor',
    category: 'seo-tools',
    desc: 'Extract all meta tags and meta data from any webpage.',
  },
  {
    slug: 'markdown-to-html',
    name: 'Markdown to HTML',
    category: 'developer-tools',
    desc: 'Convert markdown to HTML code instantly. Perfect for documentation.',
  },
  {
    slug: 'html-minifier',
    name: 'HTML Minifier',
    category: 'developer-tools',
    desc: 'Minify HTML code to reduce file size and improve performance.',
  },
  {
    slug: 'number-base-converter',
    name: 'Number Base Converter',
    category: 'converter-tools',
    desc: 'Convert between decimal, binary, octal, and hexadecimal.',
  },
  {
    slug: 'color-shades-generator',
    name: 'Color Shades Generator',
    category: 'color-tools',
    desc: 'Generate color shades, tints, and variations from a base color.',
  },
];

// Skip first two (already created)
const toolsToCreate = batch1Tools.slice(2);

toolsToCreate.forEach((tool) => {
  const toolDir = path.join(__dirname, 'app', 'tools', tool.slug);

  // Create page.tsx
  const pageContent = `import ToolLayout from '@/components/ToolLayout';
import ${tool.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')}Client from './${tool.slug}Client';

export const metadata = {
  title: '${tool.name} - Free Online Tool | QuickToolify',
  description: '${tool.desc}',
  keywords: '${tool.slug.replace(/-/g, ' ')}',
};

export default function ${tool.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')}Page() {
  return (
    <ToolLayout>
      <${tool.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')}Client />
    </ToolLayout>
  );
}
`;

  fs.writeFileSync(path.join(toolDir, 'page.tsx'), pageContent);

  // Create client component
  const componentName = tool.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  const clientContent = `'use client';

import React, { useState } from 'react';
import ToolHeader from '@/components/ToolHeader';
import ToolAdSlots from '@/components/ToolAdSlots';

export default function ${componentName}Client() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const handleProcess = () => {
    // Processing logic here
    setOutput(input);
  };

  return (
    <>
      <ToolHeader
        title="${tool.name}"
        description="${tool.desc}"
        keyword="${tool.slug.replace(/-/g, ' ')}"
      />

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <label className="block text-sm font-medium mb-2">Input</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full p-3 border rounded-lg min-h-96 font-mono text-sm"
              placeholder="Enter your text or data here..."
            />
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <label className="block text-sm font-medium mb-2">Output</label>
            <textarea
              value={output}
              readOnly
              className="w-full p-3 border rounded-lg min-h-96 font-mono text-sm bg-gray-50"
              placeholder="Output will appear here..."
            />
          </div>
        </div>

        <button
          onClick={handleProcess}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium"
        >
          Process
        </button>
      </div>

      <ToolAdSlots />
    </>
  );
}
`;

  fs.writeFileSync(path.join(toolDir, `${tool.slug}Client.tsx`), clientContent);

  console.log(`✓ Created ${tool.slug}`);
});

console.log(`\nCreated ${toolsToCreate.length} tools`);
