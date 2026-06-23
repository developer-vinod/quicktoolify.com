'use client'

import { useState, useCallback } from 'react'

interface FileMeta {
  name: string
  size: number
  type: string
  extension: string
  lastModified: number
  width?: number
  height?: number
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

function getImageDimensions(file: File): Promise<{ width: number; height: number } | null> {
  return new Promise(resolve => {
    if (!file.type.startsWith('image/')) { resolve(null); return }
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => { URL.revokeObjectURL(url); resolve({ width: img.width, height: img.height }) }
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null) }
    img.src = url
  })
}

export default function FileMetadataClient() {
  const [files, setFiles] = useState<FileMeta[]>([])
  const [dragging, setDragging] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const processFiles = useCallback(async (fileList: FileList) => {
    const results: FileMeta[] = []
    for (const file of Array.from(fileList)) {
      const ext = file.name.includes('.') ? file.name.split('.').pop()?.toLowerCase() || '' : 'none'
      const dims = await getImageDimensions(file)
      results.push({
        name: file.name,
        size: file.size,
        type: file.type || 'unknown',
        extension: ext,
        lastModified: file.lastModified,
        ...(dims || {}),
      })
    }
    setFiles(prev => [...prev, ...results])
  }, [])

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragging(false)
    if (e.dataTransfer.files.length) processFiles(e.dataTransfer.files)
  }, [processFiles])

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) processFiles(e.target.files)
  }

  const copyJson = (meta: FileMeta) => {
    navigator.clipboard.writeText(JSON.stringify(meta, null, 2))
    setCopied(meta.name)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="my-6 space-y-5">
      {/* Drop zone */}
      <div
        onDrop={onDrop}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${dragging ? 'border-purple-500 bg-purple-50' : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50'}`}
        onClick={() => document.getElementById('file-meta-input')?.click()}
      >
        <div className="text-4xl mb-3">📄</div>
        <p className="font-semibold text-gray-700">Drop files here or click to browse</p>
        <p className="text-sm text-gray-500 mt-1">Any file type supported • Multiple files OK • Nothing is uploaded</p>
        <input id="file-meta-input" type="file" multiple className="hidden" onChange={onFileSelect} />
      </div>

      {/* Results */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">{files.length} file{files.length > 1 ? 's' : ''} analyzed</h3>
            <button onClick={() => setFiles([])} className="text-sm text-red-500 hover:text-red-700 transition-colors">Clear All</button>
          </div>
          {files.map((meta, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-gray-800 break-all">{meta.name}</h4>
                  <span className="inline-block mt-1 text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                    .{meta.extension}
                  </span>
                </div>
                <button onClick={() => copyJson(meta)}
                  className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors ml-3">
                  {copied === meta.name ? '✓ Copied JSON' : 'Copy JSON'}
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <MetaItem label="File Size" value={formatSize(meta.size)} sub={`${meta.size.toLocaleString()} bytes`} />
                <MetaItem label="MIME Type" value={meta.type} />
                <MetaItem label="Extension" value={`.${meta.extension}`} />
                <MetaItem label="Last Modified" value={new Date(meta.lastModified).toLocaleDateString()} sub={new Date(meta.lastModified).toLocaleTimeString()} />
                {meta.width && meta.height && (
                  <MetaItem label="Dimensions" value={`${meta.width} × ${meta.height} px`} />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function MetaItem({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3">
      <p className="text-xs text-gray-500 font-medium mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-gray-800 break-all">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  )
}
