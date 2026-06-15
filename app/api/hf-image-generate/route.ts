import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/hf-image-generate
 * Body: { prompt: string, model?: string, width?: number, height?: number, steps?: number }
 * Uses HF_TOKEN from env — never exposed to client
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      prompt,
      model = 'black-forest-labs/FLUX.1-schnell',
      width = 1024,
      height = 1024,
    } = body as {
      prompt: string
      model?: string
      width?: number
      height?: number
    }

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }
    if (prompt.length > 500) {
      return NextResponse.json({ error: 'Prompt too long (max 500 chars)' }, { status: 400 })
    }

    const hfToken = process.env.HF_TOKEN
    if (!hfToken) {
      return NextResponse.json({ error: 'HF_TOKEN not configured' }, { status: 500 })
    }

    const apiUrl = `https://api-inference.huggingface.co/models/${model}`

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${hfToken}`,
        'Content-Type': 'application/json',
        'x-use-cache': 'false',
      },
      body: JSON.stringify({
        inputs: prompt.trim(),
        parameters: {
          width: Math.min(Math.max(width, 256), 1024),
          height: Math.min(Math.max(height, 256), 1024),
          num_inference_steps: 4, // FLUX.1-schnell is optimized for 1-4 steps
          guidance_scale: 0,      // schnell doesn't use guidance
        },
      }),
    })

    // Model loading — HF returns 503 when model is cold
    if (response.status === 503) {
      const data = await response.json().catch(() => ({}))
      const waitTime = (data as { estimated_time?: number }).estimated_time ?? 30
      return NextResponse.json(
        { error: 'Model is loading', loading: true, estimated_time: waitTime },
        { status: 503 },
      )
    }

    if (!response.ok) {
      let errMsg = 'Image generation failed'
      try {
        const errData = await response.json()
        if (errData?.error) errMsg = errData.error
      } catch { /* ignore */ }
      return NextResponse.json({ error: errMsg }, { status: response.status })
    }

    // HF returns raw image bytes
    const imageBuffer = await response.arrayBuffer()
    const imageBytes  = Buffer.from(imageBuffer)
    const contentType = response.headers.get('content-type') || 'image/png'

    return new NextResponse(imageBytes, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': String(imageBytes.length),
        'Cache-Control': 'no-store, no-cache',
        'X-Processed-By': 'HuggingFace',
      },
    })
  } catch (err) {
    console.error('[hf-image-generate]', err)
    const message = err instanceof Error ? err.message : 'Generation failed'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
