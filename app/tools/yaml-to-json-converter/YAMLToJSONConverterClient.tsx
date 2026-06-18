'use client';
import { useState } from 'react';

export default function YAMLToJSONConverterClient() {
  const [yamlText, setYamlText] = useState('');
  const [jsonOutput, setJsonOutput] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  // Simple YAML parser
  const parseYAML = (yaml: string): any => {
    try {
      const lines = yaml.split('\n');
      const result: any = {};
      let current = result;
      const stack: any[] = [result];
      let currentIndent = 0;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!line.trim() || line.trim().startsWith('#')) continue;

        const indent = line.search(/\S/);
        const content = line.trim();

        if (content.includes(':')) {
          const [key, value] = content.split(':').map((s) => s.trim());
          const parentIndent = currentIndent;

          // Adjust stack based on indentation
          while (stack.length > 1 && indent <= parentIndent) {
            stack.pop();
            currentIndent -= 2;
          }

          const parent = stack[stack.length - 1];

          // Try to parse value
          let parsedValue: any = value;
          if (value === 'true') parsedValue = true;
          else if (value === 'false') parsedValue = false;
          else if (value === 'null' || value === '') parsedValue = null;
          else if (!isNaN(Number(value)) && value !== '') parsedValue = Number(value);
          else if (value.startsWith('[') && value.endsWith(']'))
            parsedValue = value.slice(1, -1).split(',').map((s) => s.trim());
          else if (value.startsWith('"') && value.endsWith('"')) parsedValue = value.slice(1, -1);

          parent[key] = parsedValue;
          currentIndent = indent;
        }
      }

      return result;
    } catch (err) {
      throw err;
    }
  };

  const handleConvert = () => {
    if (!yamlText.trim()) {
      setError('Please paste YAML data');
      return;
    }

    try {
      const result = parseYAML(yamlText);
      setJsonOutput(JSON.stringify(result, null, 2));
      setError('');
    } catch (err: any) {
      setError(`Parse error: ${err.message}`);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <button onClick={handleConvert} className="jf-btn jf-btn-primary">
            Convert to JSON
          </button>
          <button onClick={handleCopy} disabled={!jsonOutput} className="jf-btn jf-btn-primary">
            {copied ? 'Copied!' : 'Copy JSON'}
          </button>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Paste YAML Data</span>
              <span className="jf-editor-meta">{yamlText.length} chars</span>
            </div>
            <textarea
              value={yamlText}
              onChange={(e) => setYamlText(e.target.value)}
              className="jf-textarea"
              placeholder="Paste YAML data here...&#10;Example:&#10;name: John&#10;age: 30&#10;city: NYC"
              style={{ minHeight: '300px' }}
            />
            {error && <div style={{ marginTop: '8px', color: '#ef4444', fontSize: '12px', fontWeight: 600 }}>⚠️ {error}</div>}
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">JSON Output</span>
              <span className="jf-editor-meta">{jsonOutput.length} chars</span>
            </div>
            <textarea
              value={jsonOutput}
              readOnly
              className="jf-textarea"
              placeholder="JSON output will appear here..."
              style={{ minHeight: '300px', backgroundColor: '#f8fafc' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
