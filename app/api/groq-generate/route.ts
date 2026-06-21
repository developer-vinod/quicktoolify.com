import Groq from 'groq-sdk'
import { NextRequest, NextResponse } from 'next/server'
import { summarizeTFIDF } from 'lib/tfidf'

function createGroqClient() {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) return null
  return new Groq({ apiKey })
}

function generateLocalGroq(prompt: string, opts: { length?: 'short' | 'medium' | 'long' } = {}) {
  const summary = summarizeTFIDF(prompt, { length: opts.length || 'medium' })

  // Simple deterministic expansion: use the summary as an outline
  // and produce a 2-3 paragraph local 'generated' result.
  const paragraphs = []
  paragraphs.push(`Summary: ${summary}`)
  // Expand summary into a brief article-like output
  paragraphs.push(
    `${summary}. The above captures the main points and can be used as a starting point for further editing or enrichment.`
  )
  paragraphs.push(
    `Local generator: this content was produced deterministically without calling a remote model. Original prompt: ${prompt.slice(0, 500)}`
  )

  return paragraphs.join('\n\n')
}

export async function POST(request: NextRequest) {
  try {
    const { prompt, model = 'mixtral-8x7b-32768', maxTokens = 1024, length } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const forceLocal = String(request.headers.get('x-force-local') || '') === '1'
    const groq = createGroqClient()

    // If forced local or no API key configured, use local generator
    if (forceLocal || !groq) {
      const generatedText = generateLocalGroq(prompt, { length })
      return NextResponse.json({
        success: true,
        text: generatedText,
        content: generatedText,
        model: 'local',
        usage: null,
      })
    }

    // Otherwise prefer remote but fall back to local on error
    try {
      const message = await groq.chat.completions.create({
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        model: model,
        max_tokens: maxTokens,
        temperature: 0.7,
      })

      const generatedText = message.choices[0]?.message?.content || ''

      return NextResponse.json({
        success: true,
        text: generatedText,
        content: generatedText,
        model: model,
        usage: {
          input_tokens: message.usage?.prompt_tokens,
          output_tokens: message.usage?.completion_tokens,
          total_tokens: message.usage?.total_tokens,
        },
      })
    } catch (remoteErr: any) {
      console.error('Groq remote error, falling back to local generator:', remoteErr)
      const generatedText = generateLocalGroq(prompt, { length })
      return NextResponse.json({
        success: true,
        text: generatedText,
        content: generatedText,
        model: 'local',
        usage: null,
        warning: 'Remote generation failed; returned local fallback',
      })
    }
  } catch (error: any) {
    console.error('Groq API Error:', error)
    return NextResponse.json(
      { error: error.message || 'Error generating content with Groq' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Groq API endpoint (local-first)',
    usage: 'POST to this endpoint with { prompt, model?, maxTokens? }',
    availableModels: [
      'mixtral-8x7b-32768',
      'llama-2-70b-chat',
      'llama2-70b-4096',
      'gemma-7b-it',
      'local'
    ],
  })
}
