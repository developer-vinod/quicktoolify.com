"use client"
import React, { useState } from 'react'

export default function RemoveEmptyRowsClient() {
  const [error, setError] = useState<string | null>(null)
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null)
    setDownloadUrl(null)
    const f = e.target.files && e.target.files[0]
    if (!f) return
    const name = f.name.toLowerCase()
    try {
      if (name.endsWith('.csv')) {
        const text = await f.text()
        const lines = text.split(/\r?\n/)
        const filtered = lines.filter(l => l.trim().length > 0 && l.split(',').some(cell => cell.trim() !== ''))
        const blob = new Blob([filtered.join('\n')], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        setDownloadUrl(url)
        return
      }

      // Attempt XLSX using sheetjs if available
      const XLSX = await import('xlsx')
      const arrayBuffer = await f.arrayBuffer()
      const workbook = XLSX.read(arrayBuffer, { type: 'array' })
      const newWb = XLSX.utils.book_new()
      workbook.SheetNames.forEach((name: string) => {
        const sheet = workbook.Sheets[name]
        const json = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' }) as any[][]
        const filtered = (json as any[]).filter((row: any[]) => Array.isArray(row) && row.some(cell => String(cell).trim() !== ''))
        const newSheet = XLSX.utils.aoa_to_sheet(filtered)
        XLSX.utils.book_append_sheet(newWb, newSheet, name)
      })
      const wbout = XLSX.write(newWb, { bookType: 'xlsx', type: 'array' })
      const blob = new Blob([wbout], { type: 'application/octet-stream' })
      const url = URL.createObjectURL(blob)
      setDownloadUrl(url)
    } catch (err: any) {
      setError(err?.message || String(err))
    }
  }

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Remove Empty Rows</h2>
      <p className="uploader-sub">Upload CSV or Excel. Empty rows will be removed; download cleaned file.</p>
      <input aria-label="Upload file" type="file" accept=".csv,.xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={handleFile} />
      {error && <p className="err">{error}</p>}
      {downloadUrl && (
        <div>
          <a className="btn" href={downloadUrl} download>Download Cleaned File</a>
        </div>
      )}
      {!downloadUrl && <p className="muted">Tip: For Excel support install `xlsx`.</p>}
    </section>
  )
}
