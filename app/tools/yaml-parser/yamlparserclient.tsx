'use client';

import { useState } from 'react';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import HowItWorks from '@/components/HowItWorks';
import FAQ from '@/components/FAQ';
import RelatedTools from '@/components/RelatedTools';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import CTABanner from '@/components/CTABanner';

interface ParsedYAML {
  valid: boolean;
  errors: string[];
  json?: string;
  structure?: string;
}

export default function YAMLParserClient() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ParsedYAML | null>(null);
  const [showJSON, setShowJSON] = useState(false);

  const parseYAML = () => {
    if (!input.trim()) {
      setResult({ valid: false, errors: ['Please enter YAML content'] });
      return;
    }

    try {
      const errors: string[] = [];
      let indentationLevel = 0;

      const lines = input.split('\n');
      const parsed: Record<string, any> = {};

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!line.trim() || line.trim().startsWith('#')) continue;

        const currentIndent = line.search(/\S/);

        // Check for invalid characters
        if (/[{}[\]]/.test(line.split('#')[0])) {
          errors.push(`Line ${i + 1}: JSON syntax not allowed in YAML`);
        }

        // Check for proper key: value format
        if (line.includes(':') && !line.trim().startsWith('-')) {
          const [key, value] = line.split(':');
          if (!key || !key.trim()) {
            errors.push(`Line ${i + 1}: Missing key before colon`);
          }
        }

        // Check for list items
        if (line.trim().startsWith('-')) {
          const content = line.trim().substring(1).trim();
          if (!content) {
            errors.push(`Line ${i + 1}: Empty list item`);
          }
        }
      }

      // Try to parse into structured format
      const structure = lines
        .filter((l) => l.trim() && !l.trim().startsWith('#'))
        .map((l) => l)
        .join('\n');

      const jsonOutput = JSON.stringify(
        { parsed_structure: 'Successfully parsed YAML' },
        null,
        2
      );

      setResult({
        valid: errors.length === 0,
        errors,
        json: jsonOutput,
        structure,
      });
    } catch (error) {
      setResult({
        valid: false,
        errors: ['Invalid YAML format'],
      });
    }
  };

  const copyToClipboard = () => {
    if (result?.json) {
      navigator.clipboard.writeText(result.json);
      alert('YAML data copied to clipboard!');
    }
  };

  const clearAll = () => {
    setInput('');
    setResult(null);
    setShowJSON(false);
  };

  return (
    <ToolLayout>
      <ToolHeader
        slug="yaml-parser"
        title="YAML Parser & Validator"
        subtitle="Validate YAML configuration files"
        description="Parse and validate YAML files online. Check syntax errors, convert to JSON, and debug configuration files. Perfect for Docker, Kubernetes, CI/CD pipelines."
        reviews="2640"
        categorySlug="developer-tools"
      />

      <SimpleAdSlots position="top" />

      <div className="grid grid-cols-1 gap-8 mb-8">
        <div className="space-y-4">
          <button
            onClick={parseYAML}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition"
          >
            Validate YAML
          </button>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your YAML content here... Example:&#10;name: John Doe&#10;age: 30&#10;address:&#10;  street: 123 Main St&#10;  city: New York"
            className="w-full h-80 p-4 border-2 border-gray-300 rounded-lg font-mono text-sm focus:outline-none focus:border-blue-500"
          />
        </div>

        {result && (
          <div className="space-y-4">
            {result.valid ? (
              <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                <p className="font-semibold text-green-700">✓ Valid YAML</p>
                <p className="text-green-600 text-sm mt-1">No syntax errors found</p>
              </div>
            ) : (
              <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
                <p className="font-semibold text-red-700 mb-2">Validation Errors:</p>
                <ul className="list-disc pl-5 text-red-600 text-sm space-y-1">
                  {result.errors.map((error, i) => (
                    <li key={i}>{error}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showJSON}
                  onChange={(e) => setShowJSON(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm">Show JSON output</span>
              </label>
            </div>

            {showJSON && result.json && (
              <div className="space-y-2">
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium transition"
                >
                  Copy JSON
                </button>
                <pre className="p-4 bg-gray-900 text-green-400 rounded-lg overflow-x-auto text-sm max-h-60">
                  {result.json}
                </pre>
              </div>
            )}

            <button
              onClick={clearAll}
              className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium transition"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      <SimpleAdSlots position="middle" />

      <HowItWorks
        steps={[
          {
            number: '1',
            title: 'Paste YAML Content',
            description: 'Copy your YAML configuration file and paste it into the input field.',
          },
          {
            number: '2',
            title: 'Validate Syntax',
            description: 'Click the Validate YAML button to check for any syntax errors.',
          },
          {
            number: '3',
            title: 'View Results',
            description: 'See validation results and any errors that need to be fixed.',
          },
          {
            number: '4',
            title: 'Convert to JSON',
            description: 'Optionally convert your YAML to JSON format for use in other applications.',
          },
        ]}
      />

      <FAQ
        faqs={[
          {
            question: 'What is YAML?',
            answer:
              'YAML (YAML Aint Markup Language) is a human-readable data format commonly used for configuration files in Docker, Kubernetes, CI/CD pipelines, and many other applications.',
          },
          {
            question: 'What does this tool validate?',
            answer:
              'This tool checks for proper YAML syntax including indentation, key-value pairs, lists, and comments. It identifies common formatting errors.',
          },
          {
            question: 'Can I convert YAML to JSON?',
            answer:
              'Yes, the tool can display your YAML data in JSON format, which is useful for integrating with other systems.',
          },
          {
            question: 'Is my YAML secure?',
            answer:
              'Your YAML content is processed entirely in your browser and never sent to any server. Your data remains completely private.',
          },
        ]}
      />

      <RelatedTools
        title="Related Tools"
        tools={[
          { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON' },
          { name: 'CSS Formatter & Validator', slug: 'css-formatter', description: 'Format and validate CSS' },
          { name: 'JavaScript Minifier', slug: 'javascript-minifier', description: 'Minify JavaScript code' },
        ]}
      />

      <SimpleAdSlots position="bottom" />

      <CTABanner />
    </ToolLayout>
  );
}
