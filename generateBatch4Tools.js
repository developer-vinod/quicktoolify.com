const fs = require('fs');
const path = require('path');

const batch4Tools = [
  { slug: 'json-path-extractor', name: 'JSON Path Extractor', category: 'developer-tools', desc: 'Extract values from JSON using JSONPath.' },
  { slug: 'xml-to-json', name: 'XML to JSON Converter', category: 'converter-tools', desc: 'Convert XML data to JSON format.' },
  { slug: 'ascii-text-converter', name: 'ASCII Text Converter', category: 'text-tools', desc: 'Convert text to ASCII art and codes.' },
  { slug: 'text-diff-checker', name: 'Text Diff Checker', category: 'text-tools', desc: 'Compare two texts and show differences.' },
  { slug: 'file-size-converter', name: 'File Size Converter', category: 'converter-tools', desc: 'Convert between different file size units.' },
  { slug: 'color-palette-extractor', name: 'Color Palette Extractor', category: 'color-tools', desc: 'Extract dominant color palette from images.' },
];

batch4Tools.forEach((tool) => {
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

console.log(`\nCreated ${batch4Tools.length} tools for batch 4`);
