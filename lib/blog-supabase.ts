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
