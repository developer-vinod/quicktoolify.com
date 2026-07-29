-- ═══════════════════════════════════════════════════════════════════════════
-- QuickToolify — Storage Cleanup & Data Retention Policy
-- Verified against actual DB tables (24 tables confirmed)
-- Run in Supabase SQL Editor → Primary Database
-- ═══════════════════════════════════════════════════════════════════════════

-- ─── Step 1: Immediate cleanup on existing tables ───────────────────────────

-- traffic_logs: BIGGEST table (2920 kB, 8051 rows) — keep last 90 days
DELETE FROM traffic_logs
WHERE created_at < NOW() - INTERVAL '90 days';

-- page_views: keep last 90 days
DELETE FROM page_views
WHERE created_at < NOW() - INTERVAL '90 days';

-- seo_engine_logs: keep last 90 days
DELETE FROM seo_engine_logs
WHERE created_at < NOW() - INTERVAL '90 days';

-- admin_access_logs: keep last 60 days
DELETE FROM admin_access_logs
WHERE created_at < NOW() - INTERVAL '60 days';

-- cross_post_logs: keep last 60 days (808 rows, 352 kB)
DELETE FROM cross_post_logs
WHERE created_at < NOW() - INTERVAL '60 days';

-- engagement_metrics: keep last 90 days
DELETE FROM engagement_metrics
WHERE created_at < NOW() - INTERVAL '90 days';

-- execution_logs: keep last 30 days (transient logs)
DELETE FROM execution_logs
WHERE created_at < NOW() - INTERVAL '30 days';

-- seo_audits: keep last 60 days
DELETE FROM seo_audits
WHERE created_at < NOW() - INTERVAL '60 days';

-- broken_link_audits: keep last 60 days
DELETE FROM broken_link_audits
WHERE created_at < NOW() - INTERVAL '60 days';

-- competitor_spy_runs: keep last 60 days
DELETE FROM competitor_spy_runs
WHERE created_at < NOW() - INTERVAL '60 days';

-- ─── Step 2: Create reusable monthly cleanup function ────────────────────────

CREATE OR REPLACE FUNCTION run_monthly_cleanup()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  traffic_deleted     INTEGER := 0;
  pageviews_deleted   INTEGER := 0;
  seo_logs_deleted    INTEGER := 0;
  admin_logs_deleted  INTEGER := 0;
  cross_logs_deleted  INTEGER := 0;
  engage_deleted      INTEGER := 0;
  exec_logs_deleted   INTEGER := 0;
  audits_deleted      INTEGER := 0;
  broken_deleted      INTEGER := 0;
  spy_deleted         INTEGER := 0;
BEGIN

  DELETE FROM traffic_logs WHERE created_at < NOW() - INTERVAL '90 days';
  GET DIAGNOSTICS traffic_deleted = ROW_COUNT;

  DELETE FROM page_views WHERE created_at < NOW() - INTERVAL '90 days';
  GET DIAGNOSTICS pageviews_deleted = ROW_COUNT;

  DELETE FROM seo_engine_logs WHERE created_at < NOW() - INTERVAL '90 days';
  GET DIAGNOSTICS seo_logs_deleted = ROW_COUNT;

  DELETE FROM admin_access_logs WHERE created_at < NOW() - INTERVAL '60 days';
  GET DIAGNOSTICS admin_logs_deleted = ROW_COUNT;

  DELETE FROM cross_post_logs WHERE created_at < NOW() - INTERVAL '60 days';
  GET DIAGNOSTICS cross_logs_deleted = ROW_COUNT;

  DELETE FROM engagement_metrics WHERE created_at < NOW() - INTERVAL '90 days';
  GET DIAGNOSTICS engage_deleted = ROW_COUNT;

  DELETE FROM execution_logs WHERE created_at < NOW() - INTERVAL '30 days';
  GET DIAGNOSTICS exec_logs_deleted = ROW_COUNT;

  DELETE FROM seo_audits WHERE created_at < NOW() - INTERVAL '60 days';
  GET DIAGNOSTICS audits_deleted = ROW_COUNT;

  DELETE FROM broken_link_audits WHERE created_at < NOW() - INTERVAL '60 days';
  GET DIAGNOSTICS broken_deleted = ROW_COUNT;

  DELETE FROM competitor_spy_runs WHERE created_at < NOW() - INTERVAL '60 days';
  GET DIAGNOSTICS spy_deleted = ROW_COUNT;

  RETURN jsonb_build_object(
    'run_at',               NOW()::TEXT,
    'traffic_deleted',      traffic_deleted,
    'pageviews_deleted',    pageviews_deleted,
    'seo_logs_deleted',     seo_logs_deleted,
    'admin_logs_deleted',   admin_logs_deleted,
    'cross_logs_deleted',   cross_logs_deleted,
    'engage_deleted',       engage_deleted,
    'exec_logs_deleted',    exec_logs_deleted,
    'audits_deleted',       audits_deleted,
    'broken_deleted',       broken_deleted,
    'spy_deleted',          spy_deleted,
    'total_deleted',        traffic_deleted + pageviews_deleted + seo_logs_deleted
                            + admin_logs_deleted + cross_logs_deleted + engage_deleted
                            + exec_logs_deleted + audits_deleted + broken_deleted + spy_deleted
  );
END;
$$;

-- ─── Step 3: Schedule monthly cleanup via pg_cron (if available) ─────────────

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    PERFORM cron.unschedule('quicktoolify-monthly-cleanup');
    PERFORM cron.schedule(
      'quicktoolify-monthly-cleanup',
      '0 2 1 * *',
      $cron$SELECT run_monthly_cleanup()$cron$
    );
    RAISE NOTICE 'pg_cron scheduled: runs 1st of every month at 2 AM UTC';
  ELSE
    RAISE NOTICE 'pg_cron not available — call run_monthly_cleanup() manually or via API route';
  END IF;
END;
$$;

-- ─── Step 4: Performance indexes on high-traffic tables ──────────────────────

CREATE INDEX IF NOT EXISTS idx_traffic_logs_created_at
  ON traffic_logs(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_page_views_created_at
  ON page_views(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_seo_engine_logs_created_at
  ON seo_engine_logs(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_cross_post_logs_created_at
  ON cross_post_logs(created_at DESC);

-- ─── Step 5: Verify row counts after cleanup ─────────────────────────────────
SELECT
  'traffic_logs'       AS table_name, COUNT(*) AS rows_remaining, pg_size_pretty(pg_total_relation_size('traffic_logs')) AS size FROM traffic_logs
UNION ALL
SELECT 'page_views',         COUNT(*), pg_size_pretty(pg_total_relation_size('page_views'))         FROM page_views
UNION ALL
SELECT 'cross_post_logs',    COUNT(*), pg_size_pretty(pg_total_relation_size('cross_post_logs'))    FROM cross_post_logs
UNION ALL
SELECT 'seo_engine_logs',    COUNT(*), pg_size_pretty(pg_total_relation_size('seo_engine_logs'))    FROM seo_engine_logs
UNION ALL
SELECT 'admin_access_logs',  COUNT(*), pg_size_pretty(pg_total_relation_size('admin_access_logs'))  FROM admin_access_logs
UNION ALL
SELECT 'engagement_metrics', COUNT(*), pg_size_pretty(pg_total_relation_size('engagement_metrics')) FROM engagement_metrics
UNION ALL
SELECT 'blog_posts',         COUNT(*), pg_size_pretty(pg_total_relation_size('blog_posts'))         FROM blog_posts
ORDER BY rows_remaining DESC;

-- ═══════════════════════════════════════════════════════════════════════════
-- DONE. Only existing tables used. No errors expected.
-- ═══════════════════════════════════════════════════════════════════════════
