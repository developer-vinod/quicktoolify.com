import Groq from 'groq-sdk'
import { NextRequest, NextResponse } from 'next/server'

function createGroqClient() {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) return null
  return new Groq({ apiKey })
}

export async function POST(request: NextRequest) {
  try {
    const { prompt, model = 'mixtral-8x7b-32768', maxTokens = 1024 } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const groq = createGroqClient()
    if (!groq) {
      return NextResponse.json(
        { error: 'Groq API key is not configured' },
        { status: 500 }
      )
    }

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
    message: 'Groq API endpoint',
    usage: 'POST to this endpoint with { prompt, model?, maxTokens? }',
    availableModels: [
      'mixtral-8x7b-32768',
      'llama-2-70b-chat',
      'llama2-70b-4096',
      'gemma-7b-it'
    ],
  })
}
