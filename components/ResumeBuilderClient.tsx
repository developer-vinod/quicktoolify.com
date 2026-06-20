import Link from 'next/link'

export default function ResumeBuilderClient() {
  return (
    <div className="resume-builder-cta" style={{ padding: 16 }}>
      <p className="mb-2">Create a professional resume in minutes using our new AI Resume Builder.</p>
      <Link href="/tools/resume-builder" className="btn-primary">Open Resume Builder</Link>
    </div>
  )
}
