import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  
  const { name = 'Candidate', title, experience, skills, education, tone = 'Professional' } = req.body
  if (!title || !experience) return res.status(400).json({ error: 'Missing required fields' })

  // Template-based resume generation (can be replaced with Groq API call)
  const resume = `
${name.toUpperCase()}
${title}
___________________________________________________________

PROFESSIONAL SUMMARY:
Experienced professional with strong background in ${title}. Skilled in ${skills || 'various technical areas'}. Seeking to leverage expertise to drive results and contribute to organizational success.

PROFESSIONAL EXPERIENCE:
${experience}

CORE COMPETENCIES:
${skills ? skills.split(',').map((s: string) => `• ${s.trim()}`).join('\n') : '• Leadership\n• Project Management\n• Technical Skills'}

EDUCATION:
${education || 'Education details to be added'}

___________________________________________________________
Tone: ${tone}
  `.trim()

  return res.status(200).json({ resume })
}
