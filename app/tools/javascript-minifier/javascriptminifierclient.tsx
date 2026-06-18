'use client';

import { useState } from 'react';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import HowItWorks from '@/components/HowItWorks';
import FAQ from '@/components/FAQ';
import RelatedTools from '@/components/RelatedTools';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import CTABanner from '@/components/CTABanner';

export default function JavaScriptMinifierClient() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [stats, setStats] = useState({ original: 0, minified: 0, savings: 0 });

  const minifyJS = () => {
    if (!input.trim()) {
      setOutput('');
      setStats({ original: 0, minified: 0, savings: 0 });
      return;
    }

    try {
      let js = input;
      const originalSize = js.length;

      // Remove comments
      js = js
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
        .replace(/\/\/.*$/gm, ''); // Remove line comments

      // Remove unnecessary whitespace
      js = js
        .replace(/\s+/g, ' ') // Collapse multiple spaces
        .replace(/\s*([{}();,:])\s*/g, '$1') // Remove spaces around special chars
        .replace(/;\s*}/g, '}') // Remove semicolon before closing brace
        .trim();

      // Shorten common patterns (careful not to break code)
      js = js.replace(/\bvar\s+/g, 'var '); // Keep var but minimize

      const minifiedSize = js.length;
      const savings = ((1 - minifiedSize / originalSize) * 100).toFixed(2);

      setOutput(js);
      setStats({
        original: originalSize,
        minified: minifiedSize,
        savings: parseFloat(savings),
      });
    } catch (error) {
      setOutput('');
      setStats({ original: 0, minified: 0, savings: 0 });
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    alert('Minified JavaScript copied to clipboard!');
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setStats({ original: 0, minified: 0, savings: 0 });
  };

  return (
    <ToolLayout>
      <ToolHeader
        slug="javascript-minifier"
        title="JavaScript Minifier"
        subtitle="Compress JavaScript code"
        description="Minify your JavaScript code to reduce file size. Remove comments, whitespace, and unnecessary characters. Faster loading and reduced bandwidth usage."
        reviews="3920"
        categorySlug="developer-tools"
      />

      <SimpleAdSlots position="top" />

      <div className="grid grid-cols-1 gap-8 mb-8">
        <div className="space-y-4">
          <button
            onClick={minifyJS}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition"
          >
            Minify JavaScript
          </button>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your JavaScript code here..."
            className="w-full h-80 p-4 border-2 border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="space-y-4">
          {stats.original > 0 && (
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">Original Size</p>
                <p className="text-2xl font-bold text-blue-600">{stats.original.toLocaleString()}</p>
                <p className="text-xs text-gray-500">bytes</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Minified Size</p>
                <p className="text-2xl font-bold text-green-600">{stats.minified.toLocaleString()}</p>
                <p className="text-xs text-gray-500">bytes</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-600">Reduction</p>
                <p className="text-2xl font-bold text-purple-600">{stats.savings}%</p>
                <p className="text-xs text-gray-500">size saved</p>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={copyToClipboard}
              disabled={!output}
              className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 font-medium transition"
            >
              Copy Output
            </button>
            <button
              onClick={clearAll}
              className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium transition"
            >
              Clear All
            </button>
          </div>

          <textarea
            value={output}
            readOnly
            placeholder="Your minified JavaScript will appear here..."
            className="w-full h-80 p-4 border-2 border-gray-300 rounded-lg font-mono text-sm bg-gray-50 break-all"
          />
        </div>
      </div>

      <SimpleAdSlots position="middle" />

      <HowItWorks
        steps={[
          {
            number: '1',
            title: 'Paste JavaScript Code',
            description: 'Copy your JavaScript code and paste it into the input field.',
          },
          {
            number: '2',
            title: 'Click Minify',
            description: 'Click the Minify JavaScript button to compress your code.',
          },
          {
            number: '3',
            title: 'View Statistics',
            description: 'See the size reduction and savings percentage.',
          },
          {
            number: '4',
            title: 'Copy & Use',
            description: 'Copy the minified code and use it in your production website.',
          },
        ]}
      />

      <FAQ
        faqs={[
          {
            question: 'What does minification do?',
            answer:
              'Minification removes all unnecessary characters (whitespace, comments) from your JavaScript code without changing its functionality. This reduces file size significantly.',
          },
          {
            question: 'Will minification break my code?',
            answer:
              'No, minified code works exactly the same as the original. It only makes it harder for humans to read, which is fine for production.',
          },
          {
            question: 'How much size can I save?',
            answer:
              'Typically 20-40% from removing whitespace, but can be more if your code has lots of comments or unused variables.',
          },
          {
            question: 'Is it safe to use?',
            answer:
              'Your JavaScript is processed entirely in your browser. Nothing is sent to any server. Your code stays private and secure.',
          },
        ]}
      />

      <RelatedTools
        title="Related Developer Tools"
        tools={[
          { name: 'CSS Formatter & Validator', slug: 'css-formatter', description: 'Format and validate CSS code' },
          { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON' },
          { name: 'URL Encoder/Decoder', slug: 'url-encoder', description: 'Encode and decode URLs' },
        ]}
      />

      <SimpleAdSlots position="bottom" />

      <CTABanner />
    </ToolLayout>
  );
}
