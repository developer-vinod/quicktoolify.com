import { NextRequest, NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key:    process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
})

function createLocalPlaceholder(slug: string, width: number = 256, height: number = 256): string {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'>
<defs><linearGradient id='grad' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:#1e40af;stop-opacity:1' /><stop offset='100%' style='stop-color:#3b82f6;stop-opacity:1' /></linearGradient></defs>
<rect width='100%' height='100%' fill='url(#grad)'/>
<text x='50%' y='50%' font-family='Arial' font-size='14' fill='white' text-anchor='middle' dominant-baseline='middle'>Local: ${slug}</text>
</svg>`
  return svg
}

/* ─────────────────────────────────────────────────────────
   Cloudinary Image Processing API
   POST /api/cloudinary-process
   Body: { fileData: string (base64 dataURL), slug, options }
───────────────────────────────────────────────────────── */
export async function POST(req: NextRequest) {
  let publicId: string | null = null

  try {
    const body = await req.json()
    const { fileData, slug, options = {} } = body as {
      fileData: string
      slug: string
      options: {
        outputFormat?: string
        quality?: number
        width?: number
        height?: number
        cropX?: number
        cropY?: number
        cropW?: number
        cropH?: number
        targetBytes?: number
        upscaleFactor?: number
      }
    }

    if (!fileData || !slug) {
      return NextResponse.json({ error: 'Missing fileData or slug' }, { status: 400 })
    }

    const forceLocal = String(req.headers.get('x-force-local') || '') === '1'
    const hasCloudinaryConfig = !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET)

    // If forced local or no Cloudinary config, return local placeholder
    if (forceLocal || !hasCloudinaryConfig) {
      const width = options.width || 256
      const height = options.height || 256
      const placeholder = createLocalPlaceholder(slug, width, height)
      return new NextResponse(placeholder, {
        status: 200,
        headers: {
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Cache-Control': 'no-store, no-cache',
          'X-Processed-By': 'local-placeholder',
          'X-Slug': slug,
        },
      })
    }

    /* ── 1. Upload original to Cloudinary ── */
    const uploadResult = await cloudinary.uploader.upload(fileData, {
      resource_type: 'image',
      folder: 'qt_temp',
      tags: ['temp', slug],
    })
    publicId = uploadResult.public_id

    /* ── 2. Build transformations per tool ── */
    type TransformationObject = {
      quality?: string | number
      width?: number
      height?: number
      crop?: string
      x?: number
      y?: number
      effect?: string
      background?: string
      fetch_format?: string
    }

    let transformation: TransformationObject[] = []
    let format = (options.outputFormat || 'jpg').replace('jpeg', 'jpg')

    switch (slug) {

      /* ── Image Compressor ── */
      case 'image-compressor': {
        const q = options.quality ?? 80
        const qualityStr =
          q >= 85 ? 'auto:best'
          : q >= 65 ? 'auto:good'
          : q >= 45 ? 'auto:eco'
          : 'auto:low'
        transformation = [{ quality: qualityStr }]
        format = options.outputFormat || 'jpg'
        break
      }

      /* ── AI Image Upscaler — Cloudinary e_upscale ── */
      case 'ai-image-upscaler': {
        const factor = options.upscaleFactor ?? 2
        if (factor >= 4) {
          // 4x: upscale twice
          transformation = [
            { effect: 'upscale' },
            { effect: 'upscale' },
          ]
        } else {
          transformation = [{ effect: 'upscale' }]
        }
        format = 'png'
        break
      }

      /* ── Image Resizer ── */
      case 'image-resizer': {
        const w = options.width
        const h = options.height
        if (w && h) {
          transformation = [{ width: w, height: h, crop: 'scale' }]
        } else if (w) {
          transformation = [{ width: w, crop: 'scale' }]
        } else if (h) {
          transformation = [{ height: h, crop: 'scale' }]
        }
        format = options.outputFormat || 'jpg'
        break
      }

      /* ── HEIC to JPG/PNG/WebP ── */
      case 'heic-to-jpg': {
        const q = options.quality ?? 92
        transformation = [{ quality: String(q) }]
        format = options.outputFormat || 'jpg'
        break
      }

      /* ── WebP Converter (any → webp / webp → any) ── */
      case 'webp-converter': {
        transformation = [{ quality: 'auto:good' }]
        format = options.outputFormat || 'webp'
        break
      }

      /* ── JPG → PNG (lossless, keep transparency) ── */
      case 'jpg-to-png': {
        transformation = []
        format = 'png'
        break
      }

      /* ── PNG → JPG (fill transparent with white) ── */
      case 'png-to-jpg': {
        transformation = [
          { background: 'white' },
          { quality: '92' },
        ]
        format = 'jpg'
        break
      }

      /* ── Image Cropper ── */
      case 'image-cropper': {
        const { cropX = 0, cropY = 0, cropW, cropH } = options
        if (cropW && cropH) {
          transformation = [{
            x: cropX, y: cropY,
            width: cropW, height: cropH,
            crop: 'crop',
          }]
        }
        format = options.outputFormat || 'jpg'
        break
      }

      default: {
        transformation = [{ quality: 'auto' }]
        format = options.outputFormat || 'jpg'
      }
    }

    /* ── 3. Generate Cloudinary URL with transformations ── */
    const transformedUrl = cloudinary.url(publicId, {
      transformation: transformation.length > 0 ? transformation : undefined,
      format,
      secure: true,
    })

    /* ── 4. Fetch processed image ── */
    const imageResponse = await fetch(transformedUrl)
    if (!imageResponse.ok) {
      throw new Error(`Cloudinary transform failed: ${imageResponse.status}`)
    }

    const imageBuffer = await imageResponse.arrayBuffer()
    const imageBytes  = Buffer.from(imageBuffer)

    /* ── 5. Target bytes — binary search quality (compressor only) ── */
    if (
      slug === 'image-compressor' &&
      options.targetBytes &&
      options.targetBytes > 0 &&
      format !== 'png'
    ) {
      const target = options.targetBytes
      const currentSize = imageBytes.length

      // Only do binary search if current size is too far from target
      if (Math.abs(currentSize - target) / target > 0.1) {
        // Re-upload and use explicit quality range via Cloudinary
        const targetQuality = Math.round(
          Math.max(10, Math.min(100, (target / (uploadResult.bytes || currentSize)) * 100))
        )
        const binaryUrl = cloudinary.url(publicId, {
          transformation: [{ quality: String(Math.max(10, Math.min(100, targetQuality))) }],
          format,
          secure: true,
        })
        const binaryResponse = await fetch(binaryUrl)
        if (binaryResponse.ok) {
          const binaryBuffer = await binaryResponse.arrayBuffer()
          const binaryBytes  = Buffer.from(binaryBuffer)
          // Use this result — cleanup happens in finally
          const mime = format === 'webp' ? 'image/webp' : 'image/jpeg'
          cloudinary.uploader.destroy(publicId).catch(() => {})
          publicId = null
          return new NextResponse(binaryBytes, {
            status: 200,
            headers: buildHeaders(mime, binaryBytes.length),
          })
        }
      }
    }

    /* ── 6. Cleanup & return ── */
    cloudinary.uploader.destroy(publicId).catch(() => {})
    publicId = null

    const mimeMap: Record<string, string> = {
      jpg: 'image/jpeg', jpeg: 'image/jpeg',
      png: 'image/png',  webp: 'image/webp',
      gif: 'image/gif',  avif: 'image/avif',
    }
    const mime = mimeMap[format] ?? 'image/jpeg'

    return new NextResponse(imageBytes, {
      status: 200,
      headers: buildHeaders(mime, imageBytes.length),
    })

  } catch (err) {
    console.error('[cloudinary-process]', err)
    // Cleanup on error
    if (publicId) {
      cloudinary.uploader.destroy(publicId).catch(() => {})
    }
    const message = err instanceof Error ? err.message : 'Processing failed'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

function buildHeaders(mime: string, size: number): HeadersInit {
  return {
    'Content-Type': mime,
    'Content-Length': String(size),
    'Cache-Control': 'no-store, no-cache',
    'X-Processed-By': 'Cloudinary',
    'X-Processed-Size': String(size),
  }
}
