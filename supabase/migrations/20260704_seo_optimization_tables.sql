-- SEO Optimization Tables for QuickToolify

-- Table: seo_optimized_pages
CREATE TABLE IF NOT EXISTS seo_optimized_pages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    query TEXT NOT NULL,
    page_path TEXT,
    title TEXT,
    meta_description TEXT,
    keywords TEXT[],
    content_snippet TEXT,
    category TEXT,
    country TEXT,
    is_published BOOLEAN DEFAULT FALSE,
    optimized_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: competitor_analysis
CREATE TABLE IF NOT EXISTS competitor_analysis (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    keyword TEXT NOT NULL,
    competitor_url TEXT,
    competitor_title TEXT,
    competitor_meta_description TEXT,
    word_count INT,
    backlinks_estimated INT,
    analysis_date TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table: optimization_tasks
CREATE TABLE IF NOT EXISTS optimization_tasks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    task_type TEXT NOT NULL, -- 'trending_fetch', 'seo_optimize', 'competitor_analysis'
    status TEXT DEFAULT 'pending', -- 'pending', 'running', 'completed', 'failed'
    country TEXT DEFAULT 'US',
    results JSONB,
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    error_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_seo_pages_query ON seo_optimized_pages(query);
CREATE INDEX IF NOT EXISTS idx_seo_pages_country ON seo_optimized_pages(country);
CREATE INDEX IF NOT EXISTS idx_competitor_keyword ON competitor_analysis(keyword);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON optimization_tasks(status);
