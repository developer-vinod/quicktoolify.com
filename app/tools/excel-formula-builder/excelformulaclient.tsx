"use client"
import React, { useState } from 'react'

type Rule = { pattern: RegExp, template: (m: RegExpMatchArray) => string }

const rules: Rule[] = [
  { pattern: /sum(?: of)? (.+)/i, template: (m) => `=SUM(${m[1]})` },
  { pattern: /average(?: of)? (.+)/i, template: (m) => `=AVERAGE(${m[1]})` },
  { pattern: /count(?: of)? (.+)/i, template: (m) => `=COUNT(${m[1]})` },
  { pattern: /if (.+) then (.+) else (.+)/i, template: (m) => `=IF(${m[1]}, ${m[2]}, ${m[3]})` },
  { pattern: /concatenate (.+)/i, template: (m) => `=CONCAT(${m[1]})` },
  { pattern: /vlookup (.+) in (.+) return (.+)/i, template: (m) => `=VLOOKUP(${m[1]}, ${m[2]}, ${m[3]}, FALSE)` },
]

export default function ExcelFormulaClient() {
  const [input, setInput] = useState('')
  const [formula, setFormula] = useState('')

  function generate() {
    const text = input.trim()
    if (!text) return setFormula('')
    for (const r of rules) {
      const m = text.match(r.pattern)
      if (m) return setFormula(r.template(m))
    }
    // fallback: simple helper suggestions
    setFormula(`=IF(${text}, TRUE, FALSE)`) 
  }

  return (
    <section className="uploader-section">
      <h2 className="uploader-title">Excel Formula Builder</h2>
      <p className="uploader-sub">Describe what you want in plain English and get an Excel formula.</p>
      <textarea aria-label="Describe" value={input} onChange={e => setInput(e.target.value)} rows={4} className="j2p-input" />
      <div style={{ marginTop: 12 }}>
        <button className="btn" onClick={generate}>Generate Formula</button>
      </div>
      {formula && (
        <div className="j2p-result">
          <label>Generated formula</label>
          <pre className="j2p-json-preview">{formula}</pre>
        </div>
      )}
      <div className="muted">Examples: "sum of A2:A10", "average of B2:B20", "if C2&gt;100 then "High" else "Low""</div>
    </section>
  )
}
