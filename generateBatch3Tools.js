const fs = require('fs');
const path = require('path');

const batch3Tools = [
  { slug: 'base64-file-encoder', name: 'Base64 File Encoder', category: 'file-tools', desc: 'Encode files to base64 or decode base64 data.' },
  { slug: 'pdf-metadata-editor', name: 'PDF Metadata Editor', category: 'pdf-tools', desc: 'View and edit PDF document properties.' },
  { slug: 'random-date-generator', name: 'Random Date Generator', category: 'random-tools', desc: 'Generate random dates within a range.' },
  { slug: 'qr-code-reader', name: 'QR Code Reader', category: 'web-tools', desc: 'Scan and decode QR codes from images.' },
  { slug: 'barcode-reader', name: 'Barcode Reader', category: 'web-tools', desc: 'Scan and decode various barcode formats.' },
  { slug: 'image-info-extractor', name: 'Image Info Extractor', category: 'image-tools', desc: 'Extract EXIF and image metadata.' },
  { slug: 'audio-info-extractor', name: 'Audio Info Extractor', category: 'audio-tools', desc: 'Extract audio file properties and metadata.' },
  { slug: 'url-metadata-extractor', name: 'URL Metadata Extractor', category: 'seo-tools', desc: 'Extract metadata from any URL.' },
  { slug: 'page-title-extractor', name: 'Page Title Extractor', category: 'seo-tools', desc: 'Extract page titles from URLs.' },
  { slug: 'link-extractor', name: 'Link Extractor', category: 'web-tools', desc: 'Extract all links from text or HTML.' },
];

batch3Tools.forEach((tool) => {
  const toolDir = path.join(__dirname, 'app', 'tools', tool.slug);

  // Create page.tsx
  const componentName = tool.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  const pageContent = `import ToolLayout from '@/components/ToolLayout';
import ${componentName}Client from './${tool.slug}Client';

export const metadata = {
  title: '${tool.name} - Free Online Tool | QuickToolify',
  description: '${tool.desc}',
  keywords: '${tool.slug.replace(/-/g, ' ')}',
};

export default function ${componentName}Page() {
  return (
    <ToolLayout>
      <${componentName}Client />
    </ToolLayout>
  );
}
`;

  fs.writeFileSync(path.join(toolDir, 'page.tsx'), pageContent);

  // Create client component
  const clientContent = `'use client';

import React, { useState } from 'react';
import ToolHeader from '@/components/ToolHeader';
import ToolAdSlots from '@/components/ToolAdSlots';

export default function ${componentName}Client() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const handleProcess = () => {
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
              placeholder="Enter data here..."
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

console.log(`\nCreated ${batch3Tools.length} tools for batch 3`);
