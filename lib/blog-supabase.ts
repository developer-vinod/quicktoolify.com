import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
// Service role key — bypasses RLS for server-side admin queries
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseKey

function getClient() {
  return createClient(supabaseUrl, supabaseKey)
}

// Admin client — bypasses RLS, use only in server-side API routes
function getAdminClient() {
  return createClient(supabaseUrl, supabaseServiceKey)
}

/**
 * BlogPost interface — maps to actual Supabase table columns.
 *
 * Actual table columns (from DB):
 *   id, slug, title, content, meta_description, target_keyword,
 *   category, publish_date, status, word_count, featured_image,
 *   created_at, indexed_at, schema_json, readability_score,
 *   ai_detection_score, eeat_score, aeo_score, gro_score, overall_quality_score
 *
 * Added via migration (new columns for blog-generator):
 *   excerpt, tags, seo_title, reading_time, published_at,
 *   seo_description, viral_keywords
 */
export interface BlogPost {
  id?: string
  created_at?: string

  // Core fields (match existing table)
  title: string
  slug: string
  content: string
  category: string
  featured_image?: string
  status?: string

  // New blog-generator fields (added columns)
  excerpt: string
  tags: string[]
  reading_time: string
  published_at?: string
  seo_title?: string
  seo_description?: string
  viral_keywords?: string[]

  // Legacy / existing columns (kept for compatibility)
  meta_description?: string       // = seo_description
  target_keyword?: string         // = primary keyword
  publish_date?: string           // = published_at
  word_count?: number
}

// ─── Map our BlogPost → actual DB row ────────────────────────────────────────

function toDbRow(post: BlogPost): Record<string, unknown> {
  const now = new Date().toISOString()
  return {
    title: post.title,
    slug: post.slug,
    content: post.content,
    category: post.category,
    featured_image: post.featured_image || null,
    status: post.status || 'published',

    // New columns
    excerpt: post.excerpt || '',
    tags: post.tags || [],
    reading_time: post.reading_time || '5 min read',
    published_at: post.published_at || now,
    seo_title: post.seo_title || post.title,
    seo_description: post.seo_description || post.excerpt || '',
    viral_keywords: post.viral_keywords || [],

    // Legacy columns (keep them in sync)
    meta_description: post.seo_description || post.excerpt || '',
    target_keyword: (post.viral_keywords || [])[0] || '',
    publish_date: post.published_at || now,
    word_count: post.content ? post.content.split(' ').length : 0,
  }
}

// ─── Map DB row → BlogPost (normalize column names) ──────────────────────────

function fromDbRow(row: Record<string, unknown>): BlogPost {
  return {
    id: row.id as string,
    created_at: row.created_at as string,
    title: (row.title as string) || '',
    slug: (row.slug as string) || '',
    content: (row.content as string) || '',
    category: (row.category as string) || 'Tools & Guides',
    featured_image: (row.featured_image as string) || undefined,
    status: (row.status as string) || 'published',

    // New columns — fall back to legacy if not yet added
    excerpt: (row.excerpt as string) || (row.meta_description as string) || '',
    tags: (row.tags as string[]) || [],
    reading_time: (row.reading_time as string) || `${Math.ceil(((row.word_count as number) || 500) / 200)} min read`,
    published_at: (row.published_at as string) || (row.publish_date as string) || (row.created_at as string),
    seo_title: (row.seo_title as string) || (row.title as string) || '',
    seo_description: (row.seo_description as string) || (row.meta_description as string) || '',
    viral_keywords: (row.viral_keywords as string[]) || [],

    // Legacy
    meta_description: (row.meta_description as string) || '',
    target_keyword: (row.target_keyword as string) || '',
    publish_date: (row.publish_date as string) || '',
    word_count: (row.word_count as number) || 0,
  }
}

// ─── Save blog post ───────────────────────────────────────────────────────────

export async function saveBlogToSupabase(
  post: BlogPost
): Promise<{ success: boolean; error?: string; data?: BlogPost }> {
  if (!supabaseUrl || !supabaseKey) return { success: false, error: 'Supabase not configured' }
  try {
    const supabase = getClient()
    const row = toDbRow(post)

    const { data, error } = await supabase
      .from('blog_posts')
      .insert([row])
      .select()
      .single()

    if (error) {
      // If new columns don't exist yet (schema cache error or column missing),
      // retry with only the original core columns that definitely exist
      const isColumnError =
        error.message.includes('column') ||
        error.message.includes('schema cache') ||
        error.message.includes('does not exist') ||
        error.code === 'PGRST204' ||
        error.code === '42703'

      if (isColumnError) {
        console.warn('[Supabase] Column missing — falling back to core columns only. Error:', error.message)
        const now = new Date().toISOString()
        const coreRow: Record<string, unknown> = {
          title: post.title,
          slug: post.slug,
          content: post.content,
          category: post.category,
          featured_image: post.featured_image || null,
          status: 'published',
          meta_description: post.seo_description || post.excerpt || '',
          target_keyword: (post.viral_keywords || [])[0] || post.title || '',
          publish_date: post.published_at || now,
          word_count: post.content ? post.content.split(' ').length : 0,
        }
        const { data: d2, error: e2 } = await supabase
          .from('blog_posts')
          .insert([coreRow])
          .select()
          .single()
        if (e2) return { success: false, error: `Core insert failed: ${e2.message}` }
        return { success: true, data: fromDbRow(d2 as Record<string, unknown>) }
      }
      return { success: false, error: error.message }
    }

    return { success: true, data: fromDbRow(data as Record<string, unknown>) }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// ─── Get all blogs ────────────────────────────────────────────────────────────

export async function getAllBlogsFromSupabase(): Promise<BlogPost[]> {
  if (!supabaseUrl || !supabaseKey) return []
  try {
    const supabase = getClient()

    // Only public posts belong in page output or the sitemap. If this query
    // fails (including a missing status column), fail closed instead of
    // returning drafts through an unfiltered fallback.
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('status', 'published')
      .order('publish_date', { ascending: false })

    if (error || !data) return []
    return data
      .map((row: Record<string, unknown>) => fromDbRow(row))
      .filter(post => post.status === 'published' && post.slug.trim().length > 0)
  } catch {
    return []
  }
}

// ─── Get blog by slug ─────────────────────────────────────────────────────────

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  if (!supabaseUrl || !supabaseKey) return null
  try {
    const supabase = getClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()
    if (error || !data) return null
    return fromDbRow(data as Record<string, unknown>)
  } catch {
    return null
  }
}

// ─── Get all blog slugs ───────────────────────────────────────────────────────

export async function getAllBlogSlugs(): Promise<string[]> {
  if (!supabaseUrl || !supabaseKey) return []
  try {
    const supabase = getClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('slug')
      .eq('status', 'published')
    if (error || !data) return []
    return [...new Set(data.map((b: { slug: string }) => b.slug).filter(slug => typeof slug === 'string' && slug.trim()))]
  } catch {
    return []
  }
}

// ─── 404 Logs ─────────────────────────────────────────────────────────────────

export interface NotFoundLog {
  id?: string
  created_at?: string
  path: string
  user_agent?: string
  referer?: string
  ip?: string
  count?: number
}

export async function log404ToSupabase(
  log: Omit<NotFoundLog, 'id' | 'created_at'>
): Promise<{ success: boolean; error?: string }> {
  if (!supabaseUrl || !supabaseKey) return { success: false, error: 'Supabase not configured' }
  try {
    const supabase = getClient()
    const { data: existing } = await supabase
      .from('not_found_logs')
      .select('id, count')
      .eq('path', log.path)
      .maybeSingle()
    if (existing) {
      await supabase
        .from('not_found_logs')
        .update({ count: (existing.count || 1) + 1 })
        .eq('id', existing.id)
    } else {
      await supabase
        .from('not_found_logs')
        .insert([{ path: log.path, user_agent: log.user_agent, referer: log.referer, ip: log.ip, count: 1 }])
    }
    return { success: true }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

export async function getAll404Logs(): Promise<NotFoundLog[]> {
  if (!supabaseUrl || !supabaseKey) return []
  try {
    const supabase = getClient()
    const { data, error } = await supabase
      .from('not_found_logs')
      .select('*')
      .order('count', { ascending: false })
    if (error) return []
    return data || []
  } catch { return [] }
}

// ─── Traffic Logs ─────────────────────────────────────────────────────────────

export interface TrafficLog {
  id?: string
  created_at?: string
  path: string
  referer?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  user_agent?: string
  ip?: string
  country?: string
  device_type?: string
  screen_width?: number
  screen_height?: number
}

export async function logTrafficToSupabase(
  log: Omit<TrafficLog, 'id' | 'created_at'>
): Promise<{ success: boolean; error?: string }> {
  if (!supabaseUrl || !supabaseKey) return { success: false, error: 'Supabase not configured' }
  try {
    const supabase = getClient()
    await supabase.from('traffic_logs').insert([log])
    return { success: true }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

export async function getAllTrafficLogs(limit = 100): Promise<TrafficLog[]> {
  if (!supabaseUrl || !supabaseKey) return []
  try {
    const supabase = getAdminClient() // use service role to bypass RLS
    const { data, error } = await supabase
      .from('traffic_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data || []
  } catch { return [] }
}

export async function getTrafficStats(days = 7): Promise<Record<string, unknown> | null> {
  if (!supabaseUrl || !supabaseKey) return null
  try {
    const supabase = getAdminClient() // use service role to bypass RLS
    const since = new Date()
    since.setDate(since.getDate() - days)
    const { data, error } = await supabase
      .from('traffic_logs')
      .select('*')
      .gte('created_at', since.toISOString())
    if (error || !data) return null

    const stats: Record<string, unknown> = {
      totalVisits: data.length,
      byPath: {} as Record<string, number>,
      byCountry: {} as Record<string, number>,
      byReferer: {} as Record<string, number>,
      byDevice: {} as Record<string, number>,
      byUtmSource: {} as Record<string, number>,
      byUtmMedium: {} as Record<string, number>,
      byUtmCampaign: {} as Record<string, number>,
      bySourceMedium: {} as Record<string, number>,
      rawLogs: data,
    }

    data.forEach((log: Record<string, unknown>) => {
      const bp = stats.byPath as Record<string, number>
      const bc = stats.byCountry as Record<string, number>
      const br = stats.byReferer as Record<string, number>
      const bd = stats.byDevice as Record<string, number>
      const bus = stats.byUtmSource as Record<string, number>
      const bum = stats.byUtmMedium as Record<string, number>
      const buc = stats.byUtmCampaign as Record<string, number>
      const bsm = stats.bySourceMedium as Record<string, number>

      const path = log.path as string
      bp[path] = (bp[path] || 0) + 1
      if (log.country) { const k = log.country as string; bc[k] = (bc[k] || 0) + 1 }
      if (log.referer) { const k = log.referer as string; br[k] = (br[k] || 0) + 1 }
      if (log.device_type) { const k = log.device_type as string; bd[k] = (bd[k] || 0) + 1 }
      if (log.utm_source) { const k = log.utm_source as string; bus[k] = (bus[k] || 0) + 1 }
      if (log.utm_medium) { const k = log.utm_medium as string; bum[k] = (bum[k] || 0) + 1 }
      if (log.utm_campaign) { const k = log.utm_campaign as string; buc[k] = (buc[k] || 0) + 1 }
      const sm = `${log.utm_source || 'unknown'} / ${log.utm_medium || 'unknown'}`
      bsm[sm] = (bsm[sm] || 0) + 1
    })

    return stats
  } catch { return null }
}
