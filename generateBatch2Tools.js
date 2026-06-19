const fs = require('fs');
const path = require('path');

const batch2Tools = [
  { slug: 'audio-splitter', name: 'Audio Splitter', category: 'audio-tools', desc: 'Split audio files into multiple parts by time.' },
  { slug: 'audio-fade-effects', name: 'Audio Fade In/Out', category: 'audio-tools', desc: 'Add fade in and fade out effects to audio.' },
  { slug: 'video-aspect-ratio-converter', name: 'Video Aspect Ratio Converter', category: 'video-tools', desc: 'Change video dimensions and aspect ratio.' },
  { slug: 'video-metadata-extractor', name: 'Video Metadata Extractor', category: 'video-tools', desc: 'Extract video properties, duration, codec info.' },
  { slug: 'reading-time-estimator', name: 'Reading Time Estimator', category: 'text-tools', desc: 'Calculate estimated reading time for content.' },
  { slug: 'text-analytics-tool', name: 'Text Analytics Tool', category: 'text-tools', desc: 'Analyze text for word frequency and statistics.' },
  { slug: 'markdown-to-json', name: 'Markdown to JSON', category: 'converter-tools', desc: 'Convert markdown content to JSON format.' },
  { slug: 'angle-unit-converter', name: 'Angle Unit Converter', category: 'converter-tools', desc: 'Convert between degrees, radians, gradians.' },
  { slug: 'color-space-converter', name: 'Color Space Converter', category: 'color-tools', desc: 'Convert colors between RGB, HSL, HSV, CMYK.' },
  { slug: 'file-metadata-extractor', name: 'File Metadata Extractor', category: 'file-tools', desc: 'Extract metadata from uploaded files.' },
];

batch2Tools.forEach((tool) => {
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

console.log(`\nCreated ${batch2Tools.length} tools for batch 2`);
