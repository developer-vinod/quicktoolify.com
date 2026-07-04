-- Create traffic_logs table to track website visitors
CREATE TABLE IF NOT EXISTS traffic_logs (
    id BIGSERIAL PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    path TEXT NOT NULL,
    referer TEXT,
    utm_source TEXT,
    utm_medium TEXT,
    utm_campaign TEXT,
    user_agent TEXT,
    ip TEXT,
    country TEXT,
    device_type TEXT
);

-- Add index on created_at for faster queries
CREATE INDEX IF NOT EXISTS idx_traffic_logs_created_at ON traffic_logs(created_at DESC);

-- Add index on path for popular pages queries
CREATE INDEX IF NOT EXISTS idx_traffic_logs_path ON traffic_logs(path);
