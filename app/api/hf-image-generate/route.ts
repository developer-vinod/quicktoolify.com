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
    const forceLocal = String(req.headers.get('x-force-local') || '') === '1'

    if (forceLocal || !hfToken) {
      // Local deterministic SVG fallback for image generation
      const svg = `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'>` +
        `<rect width='100%' height='100%' fill='#0f172a'/>` +
        `<foreignObject x='10' y='10' width='${width - 20}' height='${height - 20}'>` +
        `<div xmlns='http://www.w3.org/1999/xhtml' style='color:#e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.2;padding:8px;'>` +
        `<h3 style="margin:0 0 8px 0;font-size:18px">Local image placeholder</h3>` +
        `<p style="margin:0">Prompt: ${escapeHtml(prompt).slice(0, 300)}</p>` +
        `</div></foreignObject></svg>`

      return new NextResponse(svg, {
        status: 200,
        headers: {
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Cache-Control': 'no-store, no-cache',
          'X-Processed-By': 'local-svg-fallback',
        },
      })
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

function escapeHtml(str: string) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
