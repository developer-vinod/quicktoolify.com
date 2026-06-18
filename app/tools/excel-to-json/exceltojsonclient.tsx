"use client"
import React, { useState } from 'react'

export default function ExcelToJsonClient() {
  const [error, setError] = useState<string | null>(null)
  const [jsonText, setJsonText] = useState<string | null>(null)

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null)
    setJsonText(null)
    const f = e.target.files && e.target.files[0]
    if (!f) return
    const name = f.name.toLowerCase()
    try {
      if (name.endsWith('.csv')) {
        const text = await f.text()
        const rows = text.split(/\r?\n/).filter(Boolean)
        const headers = rows.shift()?.split(',') || []
        const data = rows.map(r => {
          const cols = r.split(',')
          const obj: any = {}
          headers.forEach((h, i) => obj[h.trim()] = cols[i]?.trim() ?? '')
          return obj
        })
        setJsonText(JSON.stringify(data, null, 2))
        return
      }

      // Try to parse XLSX using sheetjs (dynamic import). Install `xlsx` to enable.
      const XLSX = await import('xlsx')
      const arrayBuffer = await f.arrayBuffer()
      const workbook = XLSX.read(arrayBuffer, { type: 'array' })
      const result: any = {}
      workbook.SheetNames.forEach((name: string) => {
        const sheet = workbook.Sheets[name]
        result[name] = XLSX.utils.sheet_to_json(sheet, { defval: '' })
      })
      setJsonText(JSON.stringify(result, null, 2))
    } catch (err: any) {
      setError(err?.message || String(err))
    }
  }

  function downloadJson() {
    if (!jsonText) return
    const blob = new Blob([jsonText], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'excel.json'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Excel to JSON Converter</h2>
      <p className="uploader-sub">Upload .xlsx, .xls or .csv and get structured JSON.</p>
      <input aria-label="Upload Excel" type="file" accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={handleFile} />
      {error && <p className="err">{error}</p>}
      {jsonText && (
        <div>
          <button className="btn" onClick={downloadJson}>Download JSON</button>
          <pre className="j2p-json-preview">{jsonText}</pre>
        </div>
      )}
      {!jsonText && <p className="muted">Tip: For Excel support install the `xlsx` package.</p>}
    </section>
  )
}
