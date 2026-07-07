// Automatic SEO Optimization Cron Script
// Run this script periodically to keep your content optimized
require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');
const googleTrends = require('google-trends-api');

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Tier 1 countries to target
const TARGET_COUNTRIES = ['US', 'GB', 'CA', 'AU'];

// High-value tool categories
const TIER1_KEYWORD_CATEGORIES = [
  'image compressor', 'pdf converter', 'background remover', 'ai writer',
  'qr code generator', 'word counter', 'json formatter', 'password generator'
];

const TOOL_CATEGORIES = {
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

function categorizeQuery(query) {
  const lowerQuery = query.toLowerCase();
  for (const [category, keywords] of Object.entries(TOOL_CATEGORIES)) {
    if (keywords.some(keyword => lowerQuery.includes(keyword))) {
      return category;
    }
  }
  return 'tools';
}

function isToolRelated(query) {
  const lowerQuery = query.toLowerCase();
  return TIER1_KEYWORD_CATEGORIES.some(cat => lowerQuery.includes(cat));
}

function generateSEOMetadataForQuery(query, country) {
  const title = `${query} - 100% Free Online Tool | QuickToolify`;
  const metaDescription = `✅ Free ${query} at QuickToolify! ${query} 100% free, no signup, no watermark, instant results.`;
  const keywords = [
    query, `free ${query}`, `${query} online`, 'quicktoolify', `${query} free`, `online ${query}`
  ];
  const contentSnippet = `Our free ${query} tool is fast, easy to use, and requires no registration. ${query} instantly with QuickToolify!`;
  return { title, metaDescription, keywords, contentSnippet };
}

async function fetchTrendingQueries(countryCode) {
  try {
    const allTrends = [];
    
    console.log(`\n🌍 Fetching trends for ${countryCode}...`);
    
    // Daily Trends
    try {
      const dailyTrendsResults = await googleTrends.dailyTrends({
        geo: countryCode,
        trendDate: new Date()
      });
      
      const dailyData = JSON.parse(dailyTrendsResults);
      if (dailyData.default && dailyData.default.trendingSearchesDays) {
        const latestDay = dailyData.default.trendingSearchesDays[0];
        if (latestDay && latestDay.trendingSearches) {
          latestDay.trendingSearches.forEach((search) => {
            const query = search.title.query;
            if (isToolRelated(query)) {
              allTrends.push({
                query,
                score: search.formattedTraffic ? parseInt(search.formattedTraffic.replace(/\D/g, '')) || 100 : 100,
                country: countryCode,
                category: categorizeQuery(query),
                trendType: 'top'
              });
            }
          });
        }
      }
    } catch (e) { console.log('Daily trends fetch failed, skipping'); }
    
    // Related queries for main categories
    for (const toolCategory of TIER1_KEYWORD_CATEGORIES.slice(0, 3)) {
      try {
        const relatedResults = await googleTrends.relatedQueries({
          keyword: toolCategory,
          geo: countryCode,
          startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        });
        
        const relatedData = JSON.parse(relatedResults);
        if (relatedData.default && relatedData.default.rankedList) {
          const risingQueries = relatedData.default.rankedList[1]?.rankedKeyword || [];
          const topQueries = relatedData.default.rankedList[0]?.rankedKeyword || [];
          
          [...risingQueries, ...topQueries].forEach((item) => {
            if (isToolRelated(item.query) && !allTrends.some(t => t.query === item.query)) {
              allTrends.push({
                query: item.query,
                score: item.value || item.score || 50,
                country: countryCode,
                category: categorizeQuery(item.query),
                trendType: risingQueries.includes(item) ? 'rising' : 'top'
              });
            }
          });
        }
      } catch (e) { /* Skip */ }
    }
    
    allTrends.sort((a, b) => b.score - a.score);
    const uniqueTrends = allTrends.filter((trend, index, self) =>
      index === self.findIndex(t => t.query === trend.query)
    ).slice(0, 30);
    
    console.log(`   ✅ Found ${uniqueTrends.length} trends for ${countryCode}`);
    return uniqueTrends;
  } catch (error) {
    console.error(`❌ Error fetching trends for ${countryCode}:`, error);
    return [];
  }
}

async function saveTrendsToSupabase(trends) {
  if (trends.length === 0) return;
  try {
    await supabase.from('trending_queries').upsert(
      trends.map(t => ({ ...t, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }))
    );
  } catch (err) { console.error('Error saving trends:', err); }
}

async function saveOptimizedPages(trends) {
  for (const trend of trends) {
    try {
      const seoMeta = generateSEOMetadataForQuery(trend.query, trend.country);
      await supabase.from('seo_optimized_pages').upsert({
        query: trend.query,
        title: seoMeta.title,
        meta_description: seoMeta.metaDescription,
        keywords: seoMeta.keywords,
        content_snippet: seoMeta.contentSnippet,
        category: trend.category,
        country: trend.country,
        optimized_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }, { onConflict: 'query, country' });
    } catch (err) { console.error('Error saving page:', err); }
  }
}

async function runFullOptimization() {
  console.log('🚀 Starting automatic SEO optimization...\n');
  
  const totalTrends = [];
  for (const country of TARGET_COUNTRIES) {
    const trends = await fetchTrendingQueries(country);
    totalTrends.push(...trends);
    await saveTrendsToSupabase(trends);
    await saveOptimizedPages(trends);
  }
  
  console.log(`\n✅ Optimization complete! Total trends processed: ${totalTrends.length}`);
}

// Run the optimization
runFullOptimization().then(() => {
  console.log('\n🏁 Script finished');
  process.exit(0);
}).catch(err => {
  console.error('❌ Script failed:', err);
  process.exit(1);
});
