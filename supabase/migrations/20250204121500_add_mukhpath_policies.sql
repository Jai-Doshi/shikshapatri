-- Enable Row Level Security
ALTER TABLE mukhpath ENABLE ROW LEVEL SECURITY;

-- Create policies for mukhpath
CREATE POLICY "Anyone can read mukhpath"
  ON mukhpath
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Only admins can insert mukhpath"
  ON mukhpath
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IN (SELECT auth.uid() FROM auth.users WHERE auth.email() = 'admin@example.com'));

CREATE POLICY "Only admins can update mukhpath"
  ON mukhpath
  FOR UPDATE
  TO authenticated
  USING (auth.uid() IN (SELECT auth.uid() FROM auth.users WHERE auth.email() = 'admin@example.com'));

CREATE POLICY "Only admins can delete mukhpath"
  ON mukhpath
  FOR DELETE
  TO authenticated
  USING (auth.uid() IN (SELECT auth.uid() FROM auth.users WHERE auth.email() = 'admin@example.com'));
