import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

function getClient() {
  return createClient(supabaseUrl, supabaseKey)
}

export interface BlogPost {
  id?: string
  created_at?: string
  title: string
  slug: string
  excerpt: string
  content: string
  tags: string[]
  category: string
  reading_time: string
  published_at?: string
  seo_title?: string
  seo_description?: string
  featured_image?: string
  viral_keywords?: string[]
}

export async function saveBlogToSupabase(post: BlogPost): Promise<{ success: boolean; error?: string; data?: BlogPost }> {
  if (!supabaseUrl || !supabaseKey) return { success: false, error: 'Supabase not configured' }
  try {
    const supabase = getClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .insert([{
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        tags: post.tags,
        category: post.category,
        reading_time: post.reading_time,
        published_at: post.published_at || new Date().toISOString(),
        seo_title: post.seo_title,
        seo_description: post.seo_description,
        featured_image: post.featured_image,
        viral_keywords: post.viral_keywords || [],
      }])
      .select()
      .single()
    if (error) return { success: false, error: error.message }
    return { success: true, data }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

export async function getAllBlogsFromSupabase(): Promise<BlogPost[]> {
  if (!supabaseUrl || !supabaseKey) return []
  try {
    const supabase = getClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('published_at', { ascending: false })
    if (error) return []
    return data || []
  } catch { return [] }
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  if (!supabaseUrl || !supabaseKey) return null
  try {
    const supabase = getClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .single()
    if (error) return null
    return data
  } catch { return null }
}

export async function getAllBlogSlugs(): Promise<string[]> {
  if (!supabaseUrl || !supabaseKey) return []
  try {
    const supabase = getClient()
    const { data, error } = await supabase.from('blog_posts').select('slug')
    if (error) return []
    return data?.map((b: { slug: string }) => b.slug) || []
  } catch { return [] }
}

// 404 Logs
export interface NotFoundLog {
  id?: string
  created_at?: string
  path: string
  user_agent?: string
  referer?: string
  ip?: string
  count?: number
}

export async function log404ToSupabase(log: Omit<NotFoundLog, 'id' | 'created_at'>): Promise<{ success: boolean; error?: string }> {
  if (!supabaseUrl || !supabaseKey) return { success: false, error: 'Supabase not configured' }
  try {
    const supabase = getClient()
    
    // First check if this path was already exists
    const { data: existing } = await supabase
      .from('not_found_logs')
      .select('id, count')
      .eq('path', log.path)
      .maybeSingle()
    
    if (existing) {
      // Update count
      await supabase
        .from('not_found_logs')
        .update({ count: (existing.count || 1) + 1 })
        .eq('id', existing.id)
    } else {
      // Insert new
      await supabase
        .from('not_found_logs')
        .insert([{ path: log.path, user_agent: log.user_agent, referer: log.referer, ip: log.ip, count: 1 }])
    }
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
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
  } catch {
    return []
  }
}

// Traffic Logs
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

export async function logTrafficToSupabase(log: Omit<TrafficLog, 'id' | 'created_at'>): Promise<{ success: boolean; error?: string }> {
  if (!supabaseUrl || !supabaseKey) return { success: false, error: 'Supabase not configured' }
  try {
    const supabase = getClient()
    await supabase.from('traffic_logs').insert([log])
    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

export async function getAllTrafficLogs(limit: number = 100): Promise<TrafficLog[]> {
  if (!supabaseUrl || !supabaseKey) return []
  try {
    const supabase = getClient()
    const { data, error } = await supabase
      .from('traffic_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data || []
  } catch {
    return []
  }
}

export async function getTrafficStats(days: number = 7): Promise<any> {
  if (!supabaseUrl || !supabaseKey) return null
  try {
    const supabase = getClient()
    const since = new Date()
    since.setDate(since.getDate() - days)
    
    const { data, error } = await supabase
      .from('traffic_logs')
      .select('*')
      .gte('created_at', since.toISOString())
    
    if (error) return null
    
    // Calculate stats
    const stats = {
      totalVisits: data?.length || 0,
      byPath: {} as Record<string, number>,
      byCountry: {} as Record<string, number>,
      byReferer: {} as Record<string, number>,
      byDevice: {} as Record<string, number>,
      byUtmSource: {} as Record<string, number>,
      byUtmMedium: {} as Record<string, number>,
      byUtmCampaign: {} as Record<string, number>,
      bySourceMedium: {} as Record<string, number>,
      rawLogs: data || []
    }
    
    data?.forEach(log => {
      // By path
      stats.byPath[log.path] = (stats.byPath[log.path] || 0) + 1
      // By country
      if (log.country) stats.byCountry[log.country] = (stats.byCountry[log.country] || 0) + 1
      // By referer
      if (log.referer) stats.byReferer[log.referer] = (stats.byReferer[log.referer] || 0) + 1
      // By device
      if (log.device_type) stats.byDevice[log.device_type] = (stats.byDevice[log.device_type] || 0) + 1
      // By UTM source
      if (log.utm_source) stats.byUtmSource[log.utm_source] = (stats.byUtmSource[log.utm_source] || 0) + 1
      // By UTM medium
      if (log.utm_medium) stats.byUtmMedium[log.utm_medium] = (stats.byUtmMedium[log.utm_medium] || 0) + 1
      // By UTM campaign
      if (log.utm_campaign) stats.byUtmCampaign[log.utm_campaign] = (stats.byUtmCampaign[log.utm_campaign] || 0) + 1
      // By source/medium (combined for better clarity)
      const sourceMedium = `${log.utm_source || 'unknown'} / ${log.utm_medium || 'unknown'}`
      stats.bySourceMedium[sourceMedium] = (stats.bySourceMedium[sourceMedium] || 0) + 1
    })
    
    return stats
  } catch {
    return null
  }
}
