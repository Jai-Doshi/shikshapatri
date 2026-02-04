-- Add is_mukhpath column to verses table
ALTER TABLE verses ADD COLUMN IF NOT EXISTS is_mukhpath BOOLEAN DEFAULT false;

-- Drop mukhpath table if it exists
DROP TABLE IF EXISTS mukhpath;

-- No need for new RLS policies as verses table already has them
