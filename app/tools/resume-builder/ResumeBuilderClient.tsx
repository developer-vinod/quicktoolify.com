"use client"
import { useState } from 'react'
import SimpleAdSlots from '@/components/SimpleAdSlots'

export default function ResumeBuilderClient() {
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [experience, setExperience] = useState('')
  const [skills, setSkills] = useState('')
  const [education, setEducation] = useState('')
  const [tone, setTone] = useState('Professional')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setResult('')
    try {
      const res = await fetch('/api/resume/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, title, experience, skills, education, tone }),
      })
      const data = await res.json()
      if (data?.resume) setResult(data.resume)
      else setResult('No resume generated. Please try again.')
    } catch (err) {
      setResult('Error generating resume. Try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <SimpleAdSlots position="top" />
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4 p-4">
        <div>
          <label className="block text-sm font-medium">Full Name</label>
          <input value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full" placeholder="Jane Doe" />
        </div>

        <div>
          <label className="block text-sm font-medium">Job Title / Target Role</label>
          <input value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full" placeholder="Senior Frontend Engineer" />
        </div>

        <div>
          <label className="block text-sm font-medium">Experience (short bullet list or paragraph)</label>
          <textarea value={experience} onChange={e => setExperience(e.target.value)} className="mt-1 block w-full" rows={4} placeholder="5 years building React apps..." />
        </div>

        <div>
          <label className="block text-sm font-medium">Skills (comma separated)</label>
          <input value={skills} onChange={e => setSkills(e.target.value)} className="mt-1 block w-full" placeholder="React, TypeScript, Node.js" />
        </div>

        <div>
          <label className="block text-sm font-medium">Education (brief)</label>
          <input value={education} onChange={e => setEducation(e.target.value)} className="mt-1 block w-full" placeholder="BSc Computer Science, University X" />
        </div>

        <div>
          <label className="block text-sm font-medium">Tone</label>
          <select value={tone} onChange={e => setTone(e.target.value)} className="mt-1 block w-full">
            <option>Professional</option>
            <option>Creative</option>
            <option>Concise</option>
            <option>Technical</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <button disabled={loading} className="btn-primary px-4 py-2">{loading ? 'Generating…' : 'Generate Resume'}</button>
          <button type="button" onClick={() => { setName(''); setTitle(''); setExperience(''); setSkills(''); setEducation(''); setResult('') }} className="btn-ghost px-3 py-2">Clear</button>
        </div>
      </form>

      <div className="max-w-3xl mx-auto p-4">
        {result ? (
          <div className="prose border rounded p-4 bg-white">
            <h2>Generated Resume</h2>
            <pre className="whitespace-pre-wrap">{result}</pre>
            <div className="mt-3 flex gap-2">
              <button onClick={() => navigator.clipboard.writeText(result)} className="btn-outline px-3 py-2">Copy</button>
              <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(result)}`} download={`${name || 'resume'}.txt`} className="btn-outline px-3 py-2">Download</a>
            </div>
          </div>
        ) : (
          <div className="text-muted">Enter details and click Generate Resume.</div>
        )}
      </div>
    </div>
  )
}
