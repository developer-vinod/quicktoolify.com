-- ─── SEO Engine Logs Table ────────────────────────────────────────────────────
-- Stores daily reports from the autonomous SEO engine.
-- Run this in Supabase SQL Editor: https://app.supabase.com/project/_/sql

CREATE TABLE IF NOT EXISTS seo_engine_logs (
  id                  UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  run_date            DATE NOT NULL,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  duration_ms         INTEGER,

  -- GSC data
  gsc_available       BOOLEAN DEFAULT false,
  total_gsc_rows      INTEGER DEFAULT 0,

  -- Opportunities
  opportunities_found INTEGER DEFAULT 0,
  top_opportunities   JSONB DEFAULT '[]',

  -- AI fixes
  fixes_generated     INTEGER DEFAULT 0,
  fixes_applied       INTEGER DEFAULT 0,
  ai_fixes            JSONB DEFAULT '[]',

  -- Blog generation
  blog_generated      BOOLEAN DEFAULT false,
  blog_title          TEXT,

  -- Indexing
  urls_indexed        INTEGER DEFAULT 0,

  -- Topics
  missing_topics      TEXT[] DEFAULT '{}',

  -- Summary
  summary             TEXT
);

-- Index for fast lookup by date
CREATE INDEX IF NOT EXISTS idx_seo_engine_logs_run_date
  ON seo_engine_logs(run_date DESC);

-- Row-level security (read-only for anon, full access for service role)
ALTER TABLE seo_engine_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_read_seo_logs" ON seo_engine_logs
  FOR SELECT TO anon USING (true);

CREATE POLICY "service_write_seo_logs" ON seo_engine_logs
  FOR ALL TO service_role USING (true);
