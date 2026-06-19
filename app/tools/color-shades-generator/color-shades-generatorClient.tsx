'use client';

import React, { useState } from 'react';
import ToolHeader from '@/components/ToolHeader';
import ToolAdSlots from '@/components/ToolAdSlots';

export default function ColorShadesGeneratorClient() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const handleProcess = () => {
    // Processing logic here
    setOutput(input);
  };

  return (
    <>
      <ToolHeader
        title="Color Shades Generator"
        description="Generate color shades, tints, and variations from a base color."
        keyword="color shades generator"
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

      <ToolAdSlots type="300x250" />
    </>
  );
}
