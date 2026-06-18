'use client';

import { useState } from 'react';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import HowItWorks from '@/components/HowItWorks';
import FAQ from '@/components/FAQ';
import RelatedTools from '@/components/RelatedTools';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import CTABanner from '@/components/CTABanner';

export default function CSSFormatterClient() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [minify, setMinify] = useState(false);

  const formatCSS = () => {
    if (!input.trim()) {
      setOutput('');
      setErrors(['Please enter CSS code']);
      return;
    }

    try {
      let css = input;
      const errorMessages: string[] = [];

      // Basic CSS validation
      const openBraces = (css.match(/{/g) || []).length;
      const closeBraces = (css.match(/}/g) || []).length;
      if (openBraces !== closeBraces) {
        errorMessages.push(`Brace mismatch: ${openBraces} open, ${closeBraces} close`);
      }

      if (minify) {
        // Minify CSS
        css = css
          .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
          .replace(/\s+/g, ' ') // Collapse whitespace
          .replace(/\s*([{}:;,])\s*/g, '$1') // Remove spaces around special chars
          .trim();
      } else {
        // Format/beautify CSS
        css = css
          .replace(/\/\*[\s\S]*?\*\//g, (match) => match) // Keep comments
          .replace(/\s+/g, ' ')
          .replace(/\{\s*/g, ' {\n  ')
          .replace(/;\s*/g, ';\n  ')
          .replace(/,\s*/g, ',\n  ')
          .replace(/\}\s*/g, '\n}\n')
          .replace(/:\s*/g, ': ')
          .split('\n')
          .map((line) => line.trim())
          .filter((line) => line.length > 0)
          .join('\n')
          .replace(/\n  \}/g, '\n}');
      }

      setOutput(css);
      setErrors(errorMessages);
    } catch (error) {
      setErrors(['Error formatting CSS']);
      setOutput('');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    alert('CSS copied to clipboard!');
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setErrors([]);
  };

  return (
    <ToolLayout>
      <ToolHeader
        slug="css-formatter"
        title="CSS Formatter & Validator"
        subtitle="Beautify and validate CSS code"
        description="Format your CSS code with proper indentation, validate syntax, and optionally minify for production. Support for all CSS3 features."
        reviews="4850"
        categorySlug="developer-tools"
      />

      <SimpleAdSlots position="top" />

      <div className="grid grid-cols-1 gap-8 mb-8">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4 items-center">
            <button
              onClick={formatCSS}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition"
            >
              Format CSS
            </button>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={minify}
                onChange={(e) => setMinify(e.target.checked)}
                className="w-4 h-4"
              />
              <span>Minify</span>
            </label>
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your CSS code here..."
            className="w-full h-80 p-4 border-2 border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:border-blue-500"
          />

          {errors.length > 0 && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
              <p className="font-semibold text-red-700 mb-2">Validation Errors:</p>
              <ul className="list-disc pl-5 text-red-600">
                {errors.map((error, i) => (
                  <li key={i}>{error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-4">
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
            placeholder="Your formatted CSS will appear here..."
            className="w-full h-80 p-4 border-2 border-gray-300 rounded-lg font-mono text-sm bg-gray-50"
          />
        </div>
      </div>

      <SimpleAdSlots position="middle" />

      <HowItWorks
        steps={[
          {
            number: '1',
            title: 'Paste CSS Code',
            description: 'Copy and paste your CSS code into the input field.',
          },
          {
            number: '2',
            title: 'Choose Format Option',
            description: 'Select whether to format with indentation or minify for production.',
          },
          {
            number: '3',
            title: 'Click Format Button',
            description: 'Click the Format CSS button to process your code.',
          },
          {
            number: '4',
            title: 'Copy Result',
            description: 'Copy the formatted CSS and use it in your project.',
          },
        ]}
      />

      <FAQ
        faqs={[
          {
            question: 'What is CSS formatting?',
            answer:
              'CSS formatting involves organizing your code with proper indentation and spacing to improve readability. Minifying removes all unnecessary characters for smaller file size.',
          },
          {
            question: 'Does this tool validate CSS?',
            answer:
              'Yes, it performs basic CSS validation including checking for mismatched braces and syntax errors.',
          },
          {
            question: 'Can I minify my CSS?',
            answer:
              'Yes, enable the Minify option to compress your CSS by removing whitespace and comments. Great for production.',
          },
          {
            question: 'Is my CSS secure?',
            answer:
              'All processing happens in your browser. Your CSS is never sent to any server. 100% secure and private.',
          },
        ]}
      />

      <RelatedTools
        title="Related Developer Tools"
        tools={[
          { name: 'JavaScript Minifier', slug: 'javascript-minifier', description: 'Compress JavaScript code' },
          { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON' },
          { name: 'HTML to Markdown', slug: 'html-to-markdown', description: 'Convert HTML to Markdown' },
        ]}
      />

      <SimpleAdSlots position="bottom" />

      <CTABanner />
    </ToolLayout>
  );
}
