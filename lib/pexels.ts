/**
 * pexels.ts
 * Fetches high-quality, relevant images from Pexels API for blog posts.
 * Returns a clean PexelsImage object with all required attribution fields.
 *
 * Docs: https://www.pexels.com/api/documentation/
 * Key:  PEXELS_API_KEY in env
 */

export interface PexelsImage {
  url: string           // Direct image URL (landscape, medium quality)
  urlLarge: string      // High-res version
  urlSmall: string      // Thumbnail
  photographer: string  // Attribution name (required by Pexels ToS)
  photographerUrl: string
  pexelsUrl: string     // Link to original Pexels page
  alt: string           // Alt text for SEO
  width: number
  height: number
}

interface PexelsPhoto {
  id: number
  width: number
  height: number
  url: string
  photographer: string
  photographer_url: string
  alt: string
  src: {
    original: string
    large: string
    large2x: string
    medium: string
    small: string
    portrait: string
    landscape: string
    tiny: string
  }
}

interface PexelsResponse {
  total_results: number
  page: number
  per_page: number
  photos: PexelsPhoto[]
  next_page?: string
}

// Map blog categories/topics to better Pexels search queries
function buildSearchQuery(topic: string, category: string): string {
  const lower = topic.toLowerCase()

  if (lower.includes('image') || lower.includes('photo') || lower.includes('jpg') || lower.includes('png') || lower.includes('compress image')) {
    return 'digital photography editing computer'
  }
  if (lower.includes('pdf')) {
    return 'document paperwork business desk'
  }
  if (lower.includes('seo') || lower.includes('keyword') || lower.includes('search engine')) {
    return 'seo search engine optimization marketing'
  }
  if (lower.includes('developer') || lower.includes('code') || lower.includes('json') || lower.includes('sql') || lower.includes('regex')) {
    return 'programming code developer laptop'
  }
  if (lower.includes('video') || lower.includes('mp4') || lower.includes('convert video')) {
    return 'video editing production camera'
  }
  if (lower.includes('audio') || lower.includes('mp3') || lower.includes('music') || lower.includes('podcast')) {
    return 'audio music headphones recording'
  }
  if (lower.includes('ai') || lower.includes('artificial intelligence') || lower.includes('ai writing')) {
    return 'artificial intelligence technology future'
  }
  if (lower.includes('text') || lower.includes('word') || lower.includes('writing') || lower.includes('grammar')) {
    return 'writing text content creation desk'
  }
  if (lower.includes('background')) {
    return 'background design creative studio'
  }
  if (lower.includes('student') || lower.includes('productivity')) {
    return 'student study productivity laptop workspace'
  }
  if (lower.includes('marketer') || lower.includes('freelancer') || lower.includes('business')) {
    return 'business marketing professional workspace'
  }

  // Fallback: use category
  switch (category.toLowerCase()) {
    case 'image tools':   return 'photo editing design creative'
    case 'pdf tools':     return 'document business paperwork'
    case 'seo tools':     return 'seo digital marketing analytics'
    case 'developer tools': return 'programming software development'
    case 'text tools':    return 'writing content desk laptop'
    case 'ai tools':      return 'artificial intelligence technology'
    case 'video tools':   return 'video editing production'
    case 'audio tools':   return 'audio music recording'
    default:              return 'technology productivity workspace laptop'
  }
}

/**
 * Fetches the most relevant landscape image from Pexels for a blog post.
 * Returns null if API key not set or request fails — caller falls back to logo.
 */
export async function fetchPexelsImage(
  topic: string,
  category: string = 'productivity'
): Promise<PexelsImage | null> {
  const apiKey = process.env.PEXELS_API_KEY
  if (!apiKey) {
    console.warn('[Pexels] PEXELS_API_KEY not set — skipping image fetch')
    return null
  }

  const query = buildSearchQuery(topic, category)
  console.log(`[Pexels] Searching: "${query}" for topic: "${topic.slice(0, 60)}"`)

  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=landscape&size=large&per_page=10&page=1`,
      {
        headers: {
          Authorization: apiKey,
        },
        // 10s timeout — if Pexels is slow, fallback gracefully
        signal: AbortSignal.timeout(10000),
      }
    )

    if (!res.ok) {
      console.error(`[Pexels] API error: ${res.status} ${res.statusText}`)
      return null
    }

    const data = await res.json() as PexelsResponse

    if (!data.photos || data.photos.length === 0) {
      console.warn(`[Pexels] No results for query: "${query}"`)
      // Try a more generic fallback query
      return fetchPexelsImageByQuery('technology workspace laptop productivity')
    }

    // Pick a random photo from top 5 results for variety
    const idx = Math.floor(Math.random() * Math.min(5, data.photos.length))
    const photo = data.photos[idx]

    return {
      url: photo.src.landscape || photo.src.medium,
      urlLarge: photo.src.large2x || photo.src.large,
      urlSmall: photo.src.small,
      photographer: photo.photographer,
      photographerUrl: photo.photographer_url,
      pexelsUrl: photo.url,
      alt: photo.alt || query,
      width: photo.width,
      height: photo.height,
    }
  } catch (err) {
    console.error('[Pexels] Fetch error:', err instanceof Error ? err.message : err)
    return null
  }
}

/**
 * Direct query version — used as fallback
 */
async function fetchPexelsImageByQuery(query: string): Promise<PexelsImage | null> {
  const apiKey = process.env.PEXELS_API_KEY
  if (!apiKey) return null

  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=landscape&size=large&per_page=5&page=1`,
      { headers: { Authorization: apiKey }, signal: AbortSignal.timeout(8000) }
    )
    if (!res.ok) return null
    const data = await res.json() as PexelsResponse
    if (!data.photos?.length) return null
    const photo = data.photos[0]
    return {
      url: photo.src.landscape || photo.src.medium,
      urlLarge: photo.src.large2x || photo.src.large,
      urlSmall: photo.src.small,
      photographer: photo.photographer,
      photographerUrl: photo.photographer_url,
      pexelsUrl: photo.url,
      alt: photo.alt || query,
      width: photo.width,
      height: photo.height,
    }
  } catch {
    return null
  }
}

/**
 * Returns attribution markdown string to include in blog content
 * (Required by Pexels Terms of Service)
 */
export function buildPexelsAttribution(image: PexelsImage): string {
  return `*Photo by [${image.photographer}](${image.photographerUrl}) on [Pexels](${image.pexelsUrl})*`
}
