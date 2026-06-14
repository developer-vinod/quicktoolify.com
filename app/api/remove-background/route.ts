import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'       // Use Node.js runtime (not edge) for large file handling
export const maxDuration = 60         // 60 seconds timeout for large images

// Allow up to 22MB request body (images can be up to 20MB)
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('image') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No image file provided' }, { status: 400 })
    }

    // Validate file type
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Invalid file type. Only PNG, JPG, JPEG and WebP are supported.' }, { status: 400 })
    }

    // Validate file size (max 20MB — remove.bg supports up to 25MB)
    const MAX_SIZE = 20 * 1024 * 1024
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'File too large. Maximum size is 20MB.' }, { status: 400 })
    }

    const apiKey = process.env.REMOVE_BG_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 })
    }

    // Convert file to buffer
    const fileBuffer = await file.arrayBuffer()
    const fileBytes = new Uint8Array(fileBuffer)

    // Call remove.bg API
    const removeBgForm = new FormData()
    removeBgForm.append('image_file', new Blob([fileBytes], { type: file.type }), file.name)
    removeBgForm.append('size', 'auto') // auto = best quality available
    removeBgForm.append('format', 'png')
    removeBgForm.append('add_shadow', 'false')
    removeBgForm.append('semitransparency', 'true') // better hair/fur edges

    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-Api-Key': apiKey,
      },
      body: removeBgForm,
    })

    if (!response.ok) {
      let errorMsg = 'Background removal failed'
      try {
        const errData = await response.json()
        if (errData?.errors?.[0]?.title) {
          errorMsg = errData.errors[0].title
        }
      } catch {
        // ignore json parse error
      }
      
      // Handle specific remove.bg errors
      if (response.status === 402) {
        errorMsg = 'API credits exhausted. Please try again later.'
      } else if (response.status === 429) {
        errorMsg = 'Too many requests. Please wait a moment and try again.'
      } else if (response.status === 400) {
        errorMsg = 'Invalid image. Please try a different image file.'
      }
      
      return NextResponse.json({ error: errorMsg }, { status: response.status })
    }

    // Get the result image as buffer
    const resultBuffer = await response.arrayBuffer()

    // Return the transparent PNG directly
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
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
