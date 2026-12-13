import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
// Lazy init — avoid top-level createClient('') which throws at build time
const getSupabase = () => {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  return createClient(SUPABASE_URL, SUPABASE_KEY);
};

const TIER1_KEYWORD_CATEGORIES = [
  'image compressor', 'pdf converter', 'background remover', 'ai writer',
  'qr code generator', 'word counter', 'json formatter', 'password generator',
  'unit converter', 'color picker', 'merge pdf', 'pdf compressor', 'grammar checker',
  'plagiarism checker', 'image resizer', 'text to speech', 'resume builder',
  'age calculator', 'barcode generator', 'video to mp3', 'image to pdf',
  'online tool', 'free tool', 'ai tool'
];

const TOOL_CATEGORIES: Record<string, string[]> = {
  'image': ['image', 'photo', 'picture', 'jpg', 'png', 'gif', 'webp', 'compress', 'background'],
  'pdf': ['pdf', 'merge', 'split', 'compress', 'convert'],
  'ai': ['ai', 'artificial', 'generator', 'writer', 'content'],
  'text': ['text', 'word', 'grammar', 'plagiarism', 'paraphrase'],
  'seo': ['seo', 'keyword', 'meta', 'backlink'],
  'tools': ['tool', 'calculator', 'converter', 'generator'],
  'video': ['video', 'mp4', 'avi', 'mov'],
  'audio': ['audio', 'mp3', 'speech', 'voice'],
  'security': ['password', 'encrypt', 'security'],
  'code': ['json', 'css', 'html', 'javascript', 'formatter', 'minify']
};

export interface TrendingQuery {
  query: string;
  score: number;
  country: string;
  category: string;
  trendType: 'rising' | 'top';
}

function categorizeQuery(query: string): string {
  const lowerQuery = query.toLowerCase();
  for (const [category, keywords] of Object.entries(TOOL_CATEGORIES)) {
    if (keywords.some(keyword => lowerQuery.includes(keyword))) {
      return category;
    }
  }
  return 'tools';
}

function getFallbackTrends(countryCode: string): TrendingQuery[] {
  const curatedTrends: TrendingQuery[] = [
    { query: 'free image compressor online', score: 100, country: countryCode, category: 'image', trendType: 'top' },
    { query: 'pdf to word converter free', score: 95, country: countryCode, category: 'pdf', trendType: 'top' },
    { query: 'ai writer free', score: 90, country: countryCode, category: 'ai', trendType: 'rising' },
    { query: 'background remover online', score: 88, country: countryCode, category: 'image', trendType: 'top' },
    { query: 'qr code generator free', score: 85, country: countryCode, category: 'tools', trendType: 'top' },
    { query: 'merge pdf online free', score: 82, country: countryCode, category: 'pdf', trendType: 'top' },
    { query: 'free grammar checker', score: 80, country: countryCode, category: 'text', trendType: 'rising' },
    { query: 'pdf compressor free', score: 78, country: countryCode, category: 'pdf', trendType: 'top' },
    { query: 'password generator free', score: 75, country: countryCode, category: 'security', trendType: 'top' },
    { query: 'text to speech free', score: 72, country: countryCode, category: 'audio', trendType: 'rising' },
    { query: 'json formatter free', score: 70, country: countryCode, category: 'code', trendType: 'top' },
    { query: 'resume builder free', score: 68, country: countryCode, category: 'tools', trendType: 'rising' },
  ];
  return curatedTrends;
}

export async function fetchTrendingQueries(countryCode: string = 'US'): Promise<TrendingQuery[]> {
  try {
    return getFallbackTrends(countryCode);
  } catch (error) {
    console.error('Error fetching trends:', error);
    return getFallbackTrends(countryCode);
  }
}

export async function saveTrendingQueriesToSupabase(trends: TrendingQuery[]) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return false;
  const supabase = getSupabase();
  if (!supabase) return false;
  try {
    const { error } = await supabase
      .from('trending_queries')
      .upsert(
        trends.map(t => ({
          ...t,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }))
      );
    
    if (error) {
      console.error('Error saving trends:', error);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Error saving trends:', error);
    return false;
  }
}
