import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
// Lazy init — avoid top-level createClient('') which throws at build time
const getSupabase = () => {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  return createClient(SUPABASE_URL, SUPABASE_KEY);
};

interface SEOMetadata {
  title: string;
  metaDescription: string;
  keywords: string[];
  contentSnippet: string;
}

export function generateSEOMetadataForQuery(query: string, country: string = 'US'): SEOMetadata {
  const queryLower = query.toLowerCase();
  
  let title = `${query} - 100% Free Online Tool | QuickToolify`;
  if (country === 'US') title = `${query} - Free Online | QuickToolify - No Signup Required`;
  if (country === 'UK') title = `${query} - Free Online UK | QuickToolify - No Registration Needed`;
  
  const metaDescription = `✅ Free ${query} at QuickToolify! ${query} 100% free, no signup, no watermark, instant results.`;
  
  const keywords = [
    query,
    `free ${query}`,
    `${query} online`,
    'quicktoolify',
    `${query} free`,
    `online ${query}`,
    `free online ${query}`,
    `${query} tool`
  ];
  
  const contentSnippet = `Our free ${query} tool is fast, easy to use, and requires no registration. ${query} instantly with QuickToolify!`;
  
  return {
    title,
    metaDescription,
    keywords,
    contentSnippet
  };
}

export async function saveOptimizedPage(data: {
  query: string;
  pagePath?: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  contentSnippet: string;
  category: string;
  country: string;
}): Promise<boolean> {
  try {
    const supabase = getSupabase();
    if (!supabase) return false;
    const { error } = await supabase
      .from('seo_optimized_pages')
      .upsert({
        query: data.query,
        page_path: data.pagePath,
        title: data.title,
        meta_description: data.metaDescription,
        keywords: data.keywords,
        content_snippet: data.contentSnippet,
        category: data.category,
        country: data.country,
        optimized_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }, { onConflict: 'query, country' });
    
    if (error) {
      console.error('Error saving optimized page:', error);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error in saveOptimizedPage:', error);
    return false;
  }
}

export async function createOptimizationTask(taskType: string, country: string = 'US') {
  try {
    const supabase = getSupabase();
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('optimization_tasks')
      .insert({
        task_type: taskType,
        status: 'pending',
        country: country,
        started_at: new Date().toISOString()
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error creating task:', error);
      return null;
    }
    return data;
  } catch (error) {
    console.error('Error in createOptimizationTask:', error);
    return null;
  }
}

export async function updateTaskStatus(taskId: string, status: string, results?: any, errorMessage?: string) {
  try {
    const supabase = getSupabase();
    if (!supabase) return false;
    const updateData: any = {
      status: status,
      updated_at: new Date().toISOString()
    };
    if (results) updateData.results = results;
    if (errorMessage) updateData.error_message = errorMessage;
    if (status === 'completed') updateData.completed_at = new Date().toISOString();

    const { error } = await supabase
      .from('optimization_tasks')
      .update(updateData)
      .eq('id', taskId);
    
    if (error) {
      console.error('Error updating task:', error);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error in updateTaskStatus:', error);
    return false;
  }
}
