import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// List of high-value tool categories for Tier 1 countries
const TIER1_KEYWORD_CATEGORIES = [
  'image compressor', 'pdf converter', 'background remover', 'ai writer',
  'qr code generator', 'word counter', 'json formatter', 'password generator',
  'unit converter', 'color picker', 'merge pdf', 'pdf compressor', 'grammar checker',
  'plagiarism checker', 'image resizer', 'text to speech', 'resume builder',
  'age calculator', 'barcode generator', 'video to mp3', 'image to pdf'
];

interface TrendingQuery {
  query: string;
  score: number;
  country: string;
  category: string;
  trendType: 'rising' | 'top';
}

// Mock function - replace with real Google Trends API once package is installed
export async function fetchTrendingQueries(countryCode: string = 'US'): Promise<TrendingQuery[]> {
  try {
    // For now, return curated list of high-value trending tool queries
    const curatedTrends = [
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
    ];
    
    // Filter to only include tool-related queries
    return curatedTrends.filter(t => 
      TIER1_KEYWORD_CATEGORIES.some(cat => t.query.toLowerCase().includes(cat))
    );
  } catch (error) {
    console.error('Error fetching trends:', error);
    return [];
  }
}

// Save trending queries to Supabase
export async function saveTrendingQueriesToSupabase(trends: TrendingQuery[]) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return false;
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

// Generate SEO content for a trending tool query
export async function generateSEOMetadataForQuery(query: string) {
  const lowerQuery = query.toLowerCase();
  let title = '';
  let description = '';
  let keywords: string[] = [];
  let categorySlug = '';
  
  // Smart categorization
  if (lowerQuery.includes('image')) categorySlug = 'image-tools';
  else if (lowerQuery.includes('pdf')) categorySlug = 'pdf-tools';
  else if (lowerQuery.includes('ai')) categorySlug = 'ai-writer-tools';
  else if (lowerQuery.includes('seo')) categorySlug = 'seo-tools';
  else if (lowerQuery.includes('text') || lowerQuery.includes('word') || lowerQuery.includes('grammar')) categorySlug = 'text-tools';
  else categorySlug = 'all-tools';
  
  // Generate metadata
  title = `${query} - Free Online | QuickToolify`;
  description = `✅ ${query} 100% FREE at QuickToolify! No signup, no watermark, instant results! Trusted by users in USA, UK, Canada, Australia.`;
  keywords = [
    query, 'free ' + query, query + ' online', 'quicktoolify',
    'no signup tools', 'no watermark tools', 'free tools usa', 'free tools uk'
  ];
  
  return {
    title,
    description,
    keywords,
    categorySlug,
    query,
    generatedAt: new Date().toISOString()
  };
}
