/*
  # Add last_verse_id to user_profiles

  1. Changes
    - Add last_verse_id column to user_profiles table
    - Add foreign key constraint to verses table
*/

ALTER TABLE user_profiles
ADD COLUMN last_verse_id integer REFERENCES verses(id);

-- Update the trigger function to set default last_verse_id
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.user_profiles (user_id, username, last_verse_id)
  VALUES (new.id, new.email, 1);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;