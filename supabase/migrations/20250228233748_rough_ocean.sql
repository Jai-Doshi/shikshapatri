/*
  # Initial Schema for Shikshapatri App

  1. New Tables
    - `sections` - Stores the different sections of the Shikshapatri
      - `id` (integer, primary key)
      - `name` (text, section name)
      - `start_verse` (integer, first verse in section)
      - `end_verse` (integer, last verse in section)
    
    - `verses` - Stores all 212 verses of the Shikshapatri
      - `id` (integer, primary key)
      - `english_text` (text, verse in English)
      - `gujarati_text` (text, verse in Gujarati)
      - `image_url` (text, URL to relevant image)
      - `section_id` (integer, foreign key to sections)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `user_progress` - Tracks user reading progress
      - `id` (integer, primary key)
      - `user_id` (text, user identifier)
      - `last_verse_id` (integer, foreign key to verses)
      - `updated_at` (timestamp)
  
  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Create sections table
CREATE TABLE IF NOT EXISTS sections (
  id integer PRIMARY KEY,
  name text NOT NULL,
  start_verse integer NOT NULL,
  end_verse integer NOT NULL
);

-- Create verses table
CREATE TABLE IF NOT EXISTS verses (
  id integer PRIMARY KEY,
  english_text text NOT NULL,
  gujarati_text text NOT NULL,
  image_url text,
  section_id integer REFERENCES sections(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create user_progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id text NOT NULL,
  last_verse_id integer REFERENCES verses(id),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE verses ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Create policies for sections
CREATE POLICY "Anyone can read sections"
  ON sections
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Only admins can insert sections"
  ON sections
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IN (SELECT auth.uid() FROM auth.users WHERE auth.email() = 'admin@example.com'));

CREATE POLICY "Only admins can update sections"
  ON sections
  FOR UPDATE
  TO authenticated
  USING (auth.uid() IN (SELECT auth.uid() FROM auth.users WHERE auth.email() = 'admin@example.com'));

-- Create policies for verses
CREATE POLICY "Anyone can read verses"
  ON verses
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Only admins can insert verses"
  ON verses
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IN (SELECT auth.uid() FROM auth.users WHERE auth.email() = 'admin@example.com'));

CREATE POLICY "Only admins can update verses"
  ON verses
  FOR UPDATE
  TO authenticated
  USING (auth.uid() IN (SELECT auth.uid() FROM auth.users WHERE auth.email() = 'admin@example.com'));

CREATE POLICY "Only admins can delete verses"
  ON verses
  FOR DELETE
  TO authenticated
  USING (auth.uid() IN (SELECT auth.uid() FROM auth.users WHERE auth.email() = 'admin@example.com'));

-- Create policies for user_progress
CREATE POLICY "Users can read their own progress"
  ON user_progress
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = user_id);

-- Fixed: Changed USING to WITH CHECK for INSERT policy
CREATE POLICY "Users can insert their own progress"
  ON user_progress
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid()::text = user_id);

CREATE POLICY "Users can update their own progress"
  ON user_progress
  FOR UPDATE
  TO authenticated
  USING (auth.uid()::text = user_id);

-- Insert initial sections data
INSERT INTO sections (id, name, start_verse, end_verse)
VALUES
  (1, 'Introduction', 1, 14),
  (2, 'General Dharma', 15, 50),
  (3, 'Specific Dharma for All', 51, 100),
  (4, 'Dharma for Leaders', 101, 122),
  (5, 'Dharma for Householders', 123, 159),
  (6, 'Dharma for Women', 160, 172),
  (7, 'Dharma for Ascetics', 173, 196),
  (8, 'Conclusion', 197, 212);

-- Insert sample verse data (first 5 verses)
INSERT INTO verses (id, english_text, gujarati_text, image_url, section_id, created_at, updated_at)
VALUES
  (1, 'Now, in the town of Vadtal, I, Lord Swaminarayan, write this Shikshapatri on the 5th day of the bright half of Maha Sud in Samvat 1882.', 'હવે, વડતાલ ગામમાં, હું, ભગવાન સ્વામિનારાયણ, સંવત 1882ના મહા સુદ પાંચમના દિવસે આ શિક્ષાપત્રી લખું છું.', 'https://images.unsplash.com/photo-1617695103171-8f9c25f014c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1, now(), now()),
  
  (2, 'I bow down to Lord Krishna, who is my deity, who is with Radha, who is the cause of all incarnations, and who gives happiness to all.', 'હું ભગવાન કૃષ્ણને નમન કરું છું, જે મારા ઇષ્ટદેવ છે, જે રાધા સાથે છે, જે બધા અવતારોનું કારણ છે, અને જે બધાને સુખ આપે છે.', 'https://images.unsplash.com/photo-1600577916048-804c9191e36c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1, now(), now()),
  
  (3, 'I bow down to Dharma, Bhakti, and other deities. I write this Shikshapatri for the benefit of all my followers.', 'હું ધર્મ, ભક્તિ અને અન્ય દેવતાઓને નમન કરું છું. હું મારા બધા અનુયાયીઓના લાભ માટે આ શિક્ષાપત્રી લખું છું.', 'https://images.unsplash.com/photo-1518734040184-5a8a2c4ea6a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1, now(), now()),
  
  (4, 'All my followers should behave according to this Shikshapatri as long as they live.', 'મારા બધા અનુયાયીઓએ જીવન પર્યંત આ શિક્ષાપત્રી અનુસાર વર્તવું જોઈએ.', 'https://images.unsplash.com/photo-1507692049790-de58290a4334?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1, now(), now()),
  
  (5, 'This Shikshapatri is like a boat that helps my followers cross the ocean of worldly existence.', 'આ શિક્ષાપત્રી મારા અનુયાયીઓને સંસારના સાગરને પાર કરવામાં મદદ કરતી નૌકા જેવી છે.', 'https://images.unsplash.com/photo-1516410529446-2c777cb7366d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1, now(), now());