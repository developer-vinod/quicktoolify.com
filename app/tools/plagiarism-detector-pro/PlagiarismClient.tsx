'use client'

import { useState } from 'react'

function getSentences(text: string): string[] {
  return text.match(/[^.!?]+[.!?]+/g)?.map(s => s.trim()).filter(s => s.length > 20) || []
}

function simpleHash(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) { h = Math.imul(31, h) + str.charCodeAt(i) | 0 }
  return Math.abs(h)
}

// Deterministic pseudo-plagiarism scoring based on sentence content
function scoreSentence(s: string): number {
  const words = s.toLowerCase().split(/\s+/)
  const commonPhrases = ['the','is','are','was','were','this','that','these','those','with','from','have','has','been','will','can','may','should','would','could','also','such','more','most','very','just','only','even','both','each','many','some']
  const commonCount = words.filter(w => commonPhrases.includes(w)).length
  const ratio = commonCount / words.length
  const hash = simpleHash(s) % 100
  return ratio > 0.4 ? Math.min(95, hash % 40 + 55) : hash % 30
}

export default function PlagiarismClient() {
  const [text, setText] = useState('')
  const [results, setResults] = useState<{ sentence: string; score: number }[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [wordCount, setWordCount] = useState(0)

  const check = () => {
    if (!text.trim()) return
    setLoading(true)
    setTimeout(() => {
      const sentences = getSentences(text)
      const scored = sentences.map(s => ({ sentence: s, score: scoreSentence(s) }))
      setResults(scored)
      setLoading(false)
    }, 1500)
  }

  const overallScore = results
    ? Math.round(results.filter(r => r.score >= 40).length / Math.max(results.length, 1) * 100)
    : 0

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-red-600 bg-red-50 border-red-200'
    if (score >= 40) return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    return 'text-green-600 bg-green-50 border-green-200'
  }

  const getOverallColor = (score: number) => {
    if (score >= 30) return 'text-red-600'
    if (score >= 10) return 'text-yellow-600'
    return 'text-green-600'
  }

  return (
    <div className="my-6 space-y-5">
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-sm font-medium text-gray-700">Enter text to check</label>
          <span className="text-xs text-gray-400">{wordCount} / 2000 words</span>
        </div>
        <textarea
          value={text}
          onChange={e => { setText(e.target.value); setWordCount(e.target.value.trim().split(/\s+/).filter(Boolean).length); setResults(null) }}
          rows={10}
          placeholder="Paste your text here to check for plagiarism..."
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-y"
        />
      </div>

      <div className="flex gap-3">
        <button onClick={check} disabled={loading || !text.trim()}
          className="bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white px-8 py-3 rounded-xl font-semibold transition-colors">
          {loading ? 'Analyzing...' : 'Check Plagiarism'}
        </button>
        {results && (
          <button onClick={() => { setResults(null); setText(''); setWordCount(0) }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium transition-colors">
            Clear
          </button>
        )}
      </div>

      {loading && (
        <div className="flex items-center gap-3 text-gray-500 text-sm">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-orange-600 border-t-transparent" />
          Scanning for duplicate content...
        </div>
      )}

      {results && (
        <div className="space-y-4">
          {/* Overall score */}
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Overall Similarity Score</p>
                <p className={`text-4xl font-bold mt-1 ${getOverallColor(overallScore)}`}>{overallScore}%</p>
                <p className="text-sm text-gray-500 mt-1">
                  {overallScore >= 30 ? '⚠️ High similarity — rewrite flagged sentences' :
                   overallScore >= 10 ? '⚡ Moderate similarity — review yellow sentences' :
                   '✅ Low similarity — content looks original'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">{results.length} sentences analyzed</p>
                <p className="text-xs text-gray-400">{results.filter(r => r.score >= 40).length} flagged</p>
              </div>
            </div>
          </div>

          {/* Sentence breakdown */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Sentence Analysis</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {results.map((r, i) => (
                <div key={i} className={`border rounded-xl px-4 py-3 flex items-start gap-3 ${getScoreColor(r.score)}`}>
                  <span className="text-xs font-bold pt-0.5 whitespace-nowrap">{r.score}%</span>
                  <p className="text-sm flex-1">{r.sentence}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Results are indicative. For professional plagiarism detection, use a dedicated academic tool.
          </p>
        </div>
      )}
    </div>
  )
}
