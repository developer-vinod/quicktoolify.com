'use client'
import { useState } from 'react'

const DEFAULT_ENDPOINT = 'https://countries.trevorblades.com/graphql'
const DEFAULT_QUERY = `query {
  countries(filter: { continent: { eq: "AS" } }) {
    name
    capital
    currency
  }
}`

export default function GraphqlTesterClient() {
  const [endpoint, setEndpoint] = useState(DEFAULT_ENDPOINT)
  const [query, setQuery]       = useState(DEFAULT_QUERY)
  const [headers, setHeaders]   = useState('{\n  "Content-Type": "application/json"\n}')
  const [variables, setVariables] = useState('{}')
  const [response, setResponse] = useState('')
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [activeTab, setActiveTab] = useState<'headers' | 'variables'>('headers')

  async function runQuery() {
    setLoading(true)
    setError('')
    setResponse('')

    let parsedHeaders: Record<string, string> = { 'Content-Type': 'application/json' }
    let parsedVariables: Record<string, unknown> = {}

    try {
      parsedHeaders = JSON.parse(headers || '{}')
    } catch {
      setError('Headers must be valid JSON.')
      setLoading(false)
      return
    }
    try {
      parsedVariables = JSON.parse(variables || '{}')
    } catch {
      setError('Variables must be valid JSON.')
      setLoading(false)
      return
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: parsedHeaders,
        body: JSON.stringify({ query, variables: parsedVariables }),
      })
      const data = await res.json()
      setResponse(JSON.stringify(data, null, 2))
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(`Request failed: ${msg}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="gql-tester">
      {/* Endpoint row */}
      <div className="gql-endpoint-row">
        <span className="gql-method">POST</span>
        <input
          className="gql-endpoint-input"
          type="url"
          placeholder="https://your-api.example.com/graphql"
          value={endpoint}
          onChange={e => setEndpoint(e.target.value)}
          aria-label="GraphQL endpoint URL"
          spellCheck={false}
        />
        <button
          className="gql-run-btn"
          onClick={runQuery}
          disabled={loading || !endpoint.trim()}
          aria-label="Run GraphQL query"
        >
          {loading ? '⏳ Running…' : '▶ Run'}
        </button>
      </div>

      {/* Main panes */}
      <div className="gql-panes">
        {/* Left — Query editor */}
        <div className="gql-pane gql-pane-left">
          <div className="gql-pane-header">
            <span className="gql-pane-title">Query / Mutation</span>
          </div>
          <textarea
            className="gql-editor"
            value={query}
            onChange={e => setQuery(e.target.value)}
            spellCheck={false}
            aria-label="GraphQL query"
            placeholder="Write your GraphQL query or mutation here…"
          />

          {/* Sub-tabs: Headers / Variables */}
          <div className="gql-tabs">
            <button
              className={`gql-tab ${activeTab === 'headers' ? 'gql-tab-active' : ''}`}
              onClick={() => setActiveTab('headers')}
            >
              Headers
            </button>
            <button
              className={`gql-tab ${activeTab === 'variables' ? 'gql-tab-active' : ''}`}
              onClick={() => setActiveTab('variables')}
            >
              Variables
            </button>
          </div>
          {activeTab === 'headers' ? (
            <textarea
              className="gql-editor gql-editor-small"
              value={headers}
              onChange={e => setHeaders(e.target.value)}
              spellCheck={false}
              aria-label="Request headers as JSON"
              placeholder='{ "Authorization": "Bearer TOKEN" }'
            />
          ) : (
            <textarea
              className="gql-editor gql-editor-small"
              value={variables}
              onChange={e => setVariables(e.target.value)}
              spellCheck={false}
              aria-label="Query variables as JSON"
              placeholder='{ "id": "123" }'
            />
          )}
        </div>

        {/* Right — Response */}
        <div className="gql-pane gql-pane-right">
          <div className="gql-pane-header">
            <span className="gql-pane-title">Response</span>
            {response && (
              <button
                className="gql-copy-btn"
                onClick={() => navigator.clipboard?.writeText(response)}
                aria-label="Copy response"
              >
                Copy
              </button>
            )}
          </div>
          {error ? (
            <pre className="gql-response gql-error">{error}</pre>
          ) : loading ? (
            <div className="gql-loading">Running query…</div>
          ) : response ? (
            <pre className="gql-response">{response}</pre>
          ) : (
            <div className="gql-placeholder">
              Response will appear here after you click Run.
            </div>
          )}
        </div>
      </div>

      <style>{`
        .gql-tester { font-family: inherit; }
        .gql-endpoint-row { display: flex; gap: 8px; align-items: center; margin-bottom: 12px; }
        .gql-method { background: #4f46e5; color: #fff; border-radius: 6px; padding: 6px 12px; font-size: 13px; font-weight: 700; white-space: nowrap; }
        .gql-endpoint-input { flex: 1; border: 1.5px solid #e2e8f0; border-radius: 8px; padding: 8px 12px; font-size: 14px; outline: none; transition: border-color .15s; }
        .gql-endpoint-input:focus { border-color: #4f46e5; }
        .gql-run-btn { background: #4f46e5; color: #fff; border: none; border-radius: 8px; padding: 8px 20px; font-size: 14px; font-weight: 600; cursor: pointer; white-space: nowrap; transition: background .15s; }
        .gql-run-btn:hover:not(:disabled) { background: #4338ca; }
        .gql-run-btn:disabled { opacity: .6; cursor: not-allowed; }
        .gql-panes { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 768px) { .gql-panes { grid-template-columns: 1fr; } }
        .gql-pane { border: 1.5px solid #e2e8f0; border-radius: 10px; overflow: hidden; display: flex; flex-direction: column; }
        .gql-pane-header { display: flex; justify-content: space-between; align-items: center; background: #f8fafc; border-bottom: 1px solid #e2e8f0; padding: 8px 12px; }
        .gql-pane-title { font-size: 13px; font-weight: 600; color: #475569; }
        .gql-copy-btn { background: #e0e7ff; color: #4f46e5; border: none; border-radius: 6px; padding: 4px 10px; font-size: 12px; cursor: pointer; font-weight: 600; }
        .gql-copy-btn:hover { background: #c7d2fe; }
        .gql-editor { width: 100%; flex: 1; min-height: 200px; border: none; padding: 12px; font-family: 'Fira Mono', 'Consolas', monospace; font-size: 13px; line-height: 1.6; resize: vertical; outline: none; background: #fafaf9; color: #1e293b; }
        .gql-editor-small { min-height: 90px; border-top: 1px solid #e2e8f0; }
        .gql-tabs { display: flex; border-top: 1px solid #e2e8f0; background: #f8fafc; }
        .gql-tab { flex: 1; padding: 6px 12px; border: none; background: none; font-size: 12px; font-weight: 600; color: #94a3b8; cursor: pointer; transition: color .15s; }
        .gql-tab-active { color: #4f46e5; border-bottom: 2px solid #4f46e5; }
        .gql-response { padding: 12px; font-family: 'Fira Mono', 'Consolas', monospace; font-size: 12px; line-height: 1.6; white-space: pre-wrap; word-break: break-all; flex: 1; overflow: auto; background: #fafaf9; color: #1e293b; margin: 0; min-height: 200px; }
        .gql-error { color: #dc2626; background: #fff5f5; }
        .gql-loading { padding: 40px; text-align: center; color: #94a3b8; font-size: 14px; }
        .gql-placeholder { padding: 40px; text-align: center; color: #cbd5e1; font-size: 14px; }
      `}</style>
    </div>
  )
}
