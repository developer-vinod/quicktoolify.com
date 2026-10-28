import { NextRequest, NextResponse } from 'next/server';
import { fetchTrendingQueries, saveTrendingQueriesToSupabase } from '@/lib/trending-content';
import { generateSEOMetadataForQuery, saveOptimizedPage, createOptimizationTask, updateTaskStatus } from '@/lib/seo-optimizer';
import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers';

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { country = 'US', autoGeneratePages = false } = body;

    // Create task
    const task = await createOptimizationTask('trending_fetch', country);
    if (!task) {
      return NextResponse.json({ success: false, message: 'Failed to create optimization task' }, { status: 500 });
    }

    // Update task status to running
    await updateTaskStatus(task.id, 'running');

    try {
      // Step 1: Fetch trending queries
      const trends = await fetchTrendingQueries(country);

      // Step 2: Save trending queries to Supabase
      await saveTrendingQueriesToSupabase(trends);

      // Step 3: Generate SEO metadata for each trend and save optimized pages
      const optimizedPages: any[] = [];
      for (const trend of trends) {
        const seoMeta = generateSEOMetadataForQuery(trend.query, country);
        const saved = await saveOptimizedPage({
          query: trend.query,
          title: seoMeta.title,
          metaDescription: seoMeta.metaDescription,
          keywords: seoMeta.keywords,
          contentSnippet: seoMeta.contentSnippet,
          category: trend.category,
          country: trend.country
        });
        if (saved) {
          optimizedPages.push({ query: trend.query, ...seoMeta });
        }
      }

      // Update task status to completed
      await updateTaskStatus(task.id, 'completed', {
        trendsFetched: trends.length,
        pagesOptimized: optimizedPages.length,
        optimizedPages
      });

      return NextResponse.json({
        success: true,
        message: 'Optimization completed successfully',
        taskId: task.id,
        trendsCount: trends.length,
        optimizedPagesCount: optimizedPages.length,
        trends,
        optimizedPages
      });

    } catch (error: any) {
      await updateTaskStatus(task.id, 'failed', null, error.message);
      throw error;
    }
  } catch (error: any) {
    console.error('Error in auto-optimize:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Optimization failed' },
      { status: 500 }
    );
  }
}
