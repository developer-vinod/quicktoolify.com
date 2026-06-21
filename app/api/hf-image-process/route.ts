import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/hf-image-process
 * Handles: ai-image-upscaler, ai-photo-enhancer via HuggingFace models
 * Body: { fileData: string (base64 dataURL), slug: string }
 * Uses HF_TOKEN from env — never exposed to client
 */

const MODEL_MAP: Record<string, string> = {
  'ai-image-upscaler':  'caidas/swin2SR-realworld-sr-x4-64-bsrgan-psnr',
  'ai-photo-enhancer':  'caidas/swin2SR-classical-sr-x2-64',
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { fileData, slug } = body as { fileData: string; slug: string }

    if (!fileData || !slug) {
      return NextResponse.json({ error: 'Missing fileData or slug' }, { status: 400 })
    }

    const model = MODEL_MAP[slug]
    if (!model) {
      return NextResponse.json({ error: `No HF model configured for slug: ${slug}` }, { status: 400 })
    }

    const hfToken = process.env.HF_TOKEN
    const forceLocal = String(req.headers.get('x-force-local') || '') === '1'

    if (forceLocal || !hfToken) {
      // Local SVG placeholder for image processing
      const svg = `<?xml version="1.0" encoding="UTF-8"?>
` +
        `<svg xmlns='http://www.w3.org/2000/svg' width='512' height='512'>` +
        `<rect width='100%' height='100%' fill='#0f172a'/>` +
        `<foreignObject x='10' y='10' width='492' height='492'>` +
        `<div xmlns='http://www.w3.org/1999/xhtml' style='color:#e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:14px;padding:20px;'>` +
        `<h3 style="margin:0 0 8px 0;font-size:16px">Local ${slug} processing</h3>` +
        `<p style="margin:0">Original image placeholder (local mode)</p>` +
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

    // Convert base64 dataURL → binary buffer
    const base64Match = fileData.match(/^data:([^;]+);base64,(.+)$/)
    if (!base64Match) {
      return NextResponse.json({ error: 'Invalid file data format' }, { status: 400 })
    }
    const mimeType   = base64Match[1]
    const base64Data = base64Match[2]
    const imageBuffer = Buffer.from(base64Data, 'base64')

    // Validate file type
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedMimes.includes(mimeType)) {
      return NextResponse.json({ error: 'Only JPG, PNG, WebP supported' }, { status: 400 })
    }

    // Max 10MB check
    if (imageBuffer.length > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File too large. Max 10MB for AI processing.' }, { status: 400 })
    }

    const apiUrl = `https://api-inference.huggingface.co/models/${model}`

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${hfToken}`,
        'Content-Type': mimeType,
        'x-use-cache': 'false',
      },
      body: imageBuffer,
    })

    // Model loading
    if (response.status === 503) {
      const data = await response.json().catch(() => ({}))
      const waitTime = (data as { estimated_time?: number }).estimated_time ?? 30
      return NextResponse.json(
        { error: 'Model is loading', loading: true, estimated_time: waitTime },
        { status: 503 },
      )
    }

    if (!response.ok) {
      let errMsg = 'AI processing failed'
      try {
        const errData = await response.json()
        if (errData?.error) errMsg = errData.error
      } catch { /* ignore */ }
      return NextResponse.json({ error: errMsg }, { status: response.status })
    }

    const resultBuffer = await response.arrayBuffer()
    const resultBytes  = Buffer.from(resultBuffer)
    const contentType  = response.headers.get('content-type') || 'image/png'

    return new NextResponse(resultBytes, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': String(resultBytes.length),
        'Cache-Control': 'no-store, no-cache',
        'X-Processed-By': 'HuggingFace',
        'X-Model': model,
      },
    })
  } catch (err) {
    console.error('[hf-image-process]', err)
    const message = err instanceof Error ? err.message : 'Processing failed'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
