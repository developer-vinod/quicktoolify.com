import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const maxDuration = 60
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('image') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No image file provided' }, { status: 400 })
    }

    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid file type. Only PNG, JPG, JPEG and WebP are supported.' }, { status: 400 })
    }

    const MAX_SIZE = 20 * 1024 * 1024
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'File too large. Maximum size is 20MB.' }, { status: 400 })
    }

    const apiKey = process.env.REMOVE_BG_API_KEY
    const forceLocal = String(req.headers.get('x-force-local') || '') === '1'

    // ── If no API key configured → return clear error instead of silent fake image ──
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Background removal service is currently unavailable. Please try again later.', fallback: false },
        { status: 503 }
      )
    }

    // ── Force-local header (for dev/testing only) still returns placeholder ──
    if (forceLocal) {
      const placeholderPng = Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        'base64'
      )
      return new NextResponse(placeholderPng, {
        status: 200,
        headers: {
          'Content-Type': 'image/png',
          'Content-Disposition': 'inline; filename="background-removed-local.png"',
          'Cache-Control': 'no-store',
          'X-Processed-By': 'local-fallback',
        },
      })
    }

    const fileBuffer = await file.arrayBuffer()
    const fileBytes  = new Uint8Array(fileBuffer)

    const removeBgForm = new FormData()
    removeBgForm.append('image_file', new Blob([fileBytes], { type: file.type }), file.name)
    removeBgForm.append('size', 'auto')
    removeBgForm.append('format', 'png')
    removeBgForm.append('add_shadow', 'false')
    removeBgForm.append('semitransparency', 'true')

    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: { 'X-Api-Key': apiKey },
      body: removeBgForm,
    })

    if (!response.ok) {
      let errorMsg = 'Background removal failed'
      try {
        const errData = await response.json()
        if (errData?.errors?.[0]?.title) errorMsg = errData.errors[0].title
      } catch { /* ignore */ }

      if (response.status === 402) errorMsg = 'API credits exhausted. Please try again later.'
      else if (response.status === 429) errorMsg = 'Too many requests. Please wait a moment and try again.'
      else if (response.status === 400) errorMsg = 'Invalid image. Please try a different image file.'

      // Trigger browser fallback for any API failure
      return NextResponse.json({ error: errorMsg, fallback: true }, { status: response.status })
    }

    const resultBuffer = await response.arrayBuffer()

    return new NextResponse(resultBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': 'inline; filename="background-removed.png"',
        'Cache-Control': 'no-store',
      },
    })

  } catch (error) {
    console.error('Background removal error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred.', fallback: true },
      { status: 500 }
    )
  }
}
