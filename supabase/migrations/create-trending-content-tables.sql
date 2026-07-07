-- ============================================
-- QUICKTOOLIFY TRENDING CONTENT SYSTEM TABLES
-- ============================================

-- Table for storing trending queries from Google Trends
CREATE TABLE IF NOT EXISTS trending_queries (
  id BIGSERIAL PRIMARY KEY,
  query TEXT NOT NULL,
  score INTEGER DEFAULT 0,
  country TEXT DEFAULT 'US',
  category TEXT DEFAULT 'all-tools',
  trend_type TEXT DEFAULT 'top',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for faster lookups
CREATE INDEX IF NOT EXISTS idx_trending_queries_country ON trending_queries(country);
CREATE INDEX IF NOT EXISTS idx_trending_queries_created ON trending_queries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_trending_queries_score ON trending_queries(score DESC);

-- Table for storing automated content generation history
CREATE TABLE IF NOT EXISTS content_generation_history (
  id BIGSERIAL PRIMARY KEY,
  query TEXT NOT NULL,
  content_type TEXT, -- 'tool_page', 'blog_post', 'metadata_update'
  status TEXT DEFAULT 'pending', -- 'pending', 'generating', 'completed', 'failed'
  generated_at TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB,
  error_message TEXT
);

-- Indexes for content history
CREATE INDEX IF NOT EXISTS idx_content_history_query ON content_generation_history(query);
CREATE INDEX IF NOT EXISTS idx_content_history_status ON content_generation_history(status);
CREATE INDEX IF NOT EXISTS idx_content_history_date ON content_generation_history(generated_at DESC);

-- Table for storing seasonal content templates
CREATE TABLE IF NOT EXISTS content_templates (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  template_type TEXT,
  template_content TEXT,
  variables JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert some default seasonal templates
INSERT INTO content_templates (name, template_type, template_content, variables) VALUES
(
  'standard_tool_page',
  'tool_page',
  'Free Online {tool_name} | QuickToolify',
  '{"tool_name": "string", "category": "string", "features": "string[]"}'::jsonb
);

-- ============================================
-- END OF MIGRATION
-- ============================================
