'use client';

import React, { useState } from 'react';
import ToolHeader from '@/components/ToolHeader';
import ToolAdSlots from '@/components/ToolAdSlots';

export default function TextSummarizerProClient() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [ratio, setRatio] = useState(30);

  const handleSummarize = () => {
    // Simple word-based summarization
    const sentences = input.split(/[.!?]+/).filter(s => s.trim());
    const targetLength = Math.ceil(sentences.length * (ratio / 100));
    const summary = sentences.slice(0, targetLength).join('. ') + '.';
    setOutput(summary);
  };

  return (
    <>
      <ToolHeader
        title="Text Summarizer Pro"
        description="Summarize long text with adjustable compression ratio. Create concise summaries instantly."
        keyword="text summarizer pro"
      />

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <label className="block text-sm font-medium mb-2">Your Text</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full p-3 border rounded-lg min-h-96 font-mono text-sm"
              placeholder="Paste your text here to summarize..."
            />
            <p className="text-xs text-gray-600 mt-2">{input.split(' ').length} words</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <label className="block text-sm font-medium mb-2">Summary</label>
            <textarea
              value={output}
              readOnly
              className="w-full p-3 border rounded-lg min-h-96 font-mono text-sm bg-gray-50"
              placeholder="Summary will appear here..."
            />
            <p className="text-xs text-gray-600 mt-2">{output.split(' ').length} words</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <label className="block text-sm font-medium mb-2">Summary Length: {ratio}%</label>
          <input
            type="range"
            min="10"
            max="100"
            value={ratio}
            onChange={(e) => setRatio(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <button
          onClick={handleSummarize}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium"
        >
          Summarize Text
        </button>
      </div>

      <ToolAdSlots type="300x250" />
    </>
  );
}
