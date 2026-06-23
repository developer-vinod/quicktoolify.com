'use client'

import { useState, useRef } from 'react'

type Delimiter = ',' | ';' | '\t' | '|'

const DELIMITER_OPTIONS: { label: string; value: Delimiter }[] = [
  { label: 'Comma (,)', value: ',' },
  { label: 'Semicolon (;)', value: ';' },
  { label: 'Tab (\\t)', value: '\t' },
  { label: 'Pipe (|)', value: '|' },
]

const SAMPLE_CSV = `name,age,city,country
Alice,30,New York,USA
Bob,25,London,UK
Charlie,35,"Paris, France",France`

/**
 * Parse a single CSV row, respecting double-quoted fields.
 * Returns an array of string cell values.
 */
function parseCsvRow(row: string, delimiter: Delimiter): string[] {
  const cells: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < row.length; i++) {
    const ch = row[i]

    if (ch === '"') {
      if (inQuotes && row[i + 1] === '"') {
        // Escaped double-quote inside quoted field
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === delimiter && !inQuotes) {
      cells.push(current)
      current = ''
    } else {
      current += ch
    }
  }

  cells.push(current)
  return cells
}

/**
 * Convert CSV string to JSON string.
 * Returns the formatted JSON or throws an error with a message.
 */
function convertCsvToJson(csv: string, delimiter: Delimiter, hasHeader: boolean): string {
  const rawLines = csv.split(/\r?\n/)
  // Filter out completely empty trailing lines
  const lines = rawLines.filter((line, index) => {
    if (index === rawLines.length - 1 && line.trim() === '') return false
    return true
  })

  if (lines.length === 0) {
    throw new Error('No data found in the CSV input.')
  }

  if (hasHeader) {
    if (lines.length < 2) {
      throw new Error('CSV must have at least a header row and one data row.')
    }
    const headers = parseCsvRow(lines[0], delimiter)
    const result: Record<string, string>[] = []

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i]
      if (line.trim() === '') continue
      const cells = parseCsvRow(line, delimiter)
      const obj: Record<string, string> = {}
      headers.forEach((header, idx) => {
        obj[header] = cells[idx] !== undefined ? cells[idx] : ''
      })
      result.push(obj)
    }

    return JSON.stringify(result, null, 2)
  } else {
    const result: string[][] = []

    for (const line of lines) {
      if (line.trim() === '') continue
      result.push(parseCsvRow(line, delimiter))
    }

    return JSON.stringify(result, null, 2)
  }
}

export default function CsvToJsonOnlineClient() {
  const [csvInput, setCsvInput] = useState('')
  const [delimiter, setDelimiter] = useState<Delimiter>(',')
  const [hasHeader, setHasHeader] = useState(true)
  const [jsonOutput, setJsonOutput] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleConvert = () => {
    setError('')
    setJsonOutput('')
    setCopied(false)

    const trimmed = csvInput.trim()
    if (!trimmed) {
      setError('Please paste CSV data or upload a CSV file first.')
      return
    }

    try {
      const result = convertCsvToJson(trimmed, delimiter, hasHeader)
      setJsonOutput(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.')
    }
  }

  const handleCopy = async () => {
    if (!jsonOutput) return
    try {
      await navigator.clipboard.writeText(jsonOutput)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Failed to copy to clipboard.')
    }
  }

  const handleLoadSample = () => {
    setCsvInput(SAMPLE_CSV)
    setDelimiter(',')
    setHasHeader(true)
    setJsonOutput('')
    setError('')
    setCopied(false)
  }

  const handleClear = () => {
    setCsvInput('')
    setJsonOutput('')
    setError('')
    setCopied(false)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.name.endsWith('.csv') && file.type !== 'text/csv') {
      setError('Please upload a valid .csv file.')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const text = event.target?.result
      if (typeof text === 'string') {
        setCsvInput(text)
        setJsonOutput('')
        setError('')
        setCopied(false)
      }
    }
    reader.onerror = () => {
      setError('Failed to read the file. Please try again.')
    }
    reader.readAsText(file)

    // Reset input so the same file can be re-uploaded if needed
    e.target.value = ''
  }

  return (
    <div style={{ maxWidth: '900px', margin: '20px auto', padding: '20px' }}>
      {/* Options row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'flex-end', marginBottom: '16px' }}>
        {/* Delimiter selector */}
        <div style={{ flex: '1 1 200px' }}>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>
            Delimiter
          </label>
          <select
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value as Delimiter)}
            style={{ padding: '10px 12px', width: '100%', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '14px' }}
          >
            {DELIMITER_OPTIONS.map((opt) => (
              <option key={opt.label} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Header toggle */}
        <div style={{ flex: '1 1 220px', display: 'flex', alignItems: 'center', gap: '10px', paddingBottom: '10px' }}>
          <input
            id="header-toggle"
            type="checkbox"
            checked={hasHeader}
            onChange={(e) => setHasHeader(e.target.checked)}
            style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#7c3aed' }}
          />
          <label htmlFor="header-toggle" style={{ fontWeight: 600, cursor: 'pointer', userSelect: 'none' }}>
            First row is header
          </label>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '8px', paddingBottom: '10px' }}>
          <button
            onClick={handleLoadSample}
            style={{ padding: '10px 16px', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 600 }}
          >
            Load Sample
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{ padding: '10px 16px', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 600 }}
          >
            📂 Upload CSV
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </div>
      </div>

      {/* CSV input */}
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>
          CSV Input
        </label>
        <textarea
          value={csvInput}
          onChange={(e) => setCsvInput(e.target.value)}
          placeholder={`Paste CSV data here, e.g.:\nname,age,city\nAlice,30,New York\nBob,25,London`}
          rows={10}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '6px',
            border: '1px solid #d1d5db',
            fontSize: '14px',
            fontFamily: 'monospace',
            resize: 'vertical',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Error */}
      {error && (
        <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fca5a5', borderRadius: '6px', padding: '12px 16px', color: '#dc2626', marginBottom: '16px', fontSize: '14px' }}>
          ⚠️ {error}
        </div>
      )}

      {/* Convert button */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button
          onClick={handleConvert}
          style={{
            flex: 1,
            padding: '13px',
            backgroundColor: '#7c3aed',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          ⚡ Convert to JSON
        </button>
        <button
          onClick={handleClear}
          style={{ padding: '13px 20px', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '15px', cursor: 'pointer', fontWeight: 600 }}
        >
          Clear
        </button>
      </div>

      {/* JSON output */}
      {jsonOutput && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <label style={{ fontWeight: 600 }}>JSON Output</label>
            <button
              onClick={handleCopy}
              style={{
                padding: '8px 16px',
                backgroundColor: copied ? '#10b981' : '#7c3aed',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background-color 0.2s',
              }}
            >
              {copied ? '✅ Copied!' : '📋 Copy JSON'}
            </button>
          </div>
          <textarea
            readOnly
            value={jsonOutput}
            rows={16}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid #d1d5db',
              fontSize: '14px',
              fontFamily: 'monospace',
              backgroundColor: '#f9fafb',
              resize: 'vertical',
              boxSizing: 'border-box',
              color: '#111827',
            }}
          />
        </div>
      )}

      {/* Tips */}
      <div style={{ backgroundColor: '#f5f3ff', padding: '16px', borderRadius: '6px', marginTop: '24px', border: '1px solid #ede9fe' }}>
        <h4 style={{ margin: '0 0 8px', color: '#7c3aed' }}>💡 Tips</h4>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', color: '#374151', lineHeight: '1.7' }}>
          <li>Fields with commas must be wrapped in double quotes, e.g. <code>&quot;New York, NY&quot;</code></li>
          <li>Use the <strong>Load Sample</strong> button to see a quick example</li>
          <li>Toggle <strong>First row is header</strong> off to get an array of arrays</li>
          <li>Switch the delimiter if your CSV uses semicolons, tabs, or pipes</li>
          <li>All processing is done in your browser — your data never leaves your device</li>
        </ul>
      </div>
    </div>
  )
}
