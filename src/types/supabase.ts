export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      verses: {
        Row: {
          id: number
          english_text: string
          gujarati_text: string
          hindi_text: string
          image_url: string
          section_id: number
          is_mukhpath: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          english_text: string
          gujarati_text?: string
          hindi_text?: string
          image_url?: string
          section_id: number
          is_mukhpath?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          english_text?: string
          gujarati_text?: string
          hindi_text?: string
          image_url?: string
          section_id?: number
          is_mukhpath?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      sections: {
        Row: {
          id: number
          name: string
          start_verse: number
          end_verse: number
        }
        Insert: {
          id?: number
          name: string
          start_verse: number
          end_verse: number
        }
        Update: {
          id?: number
          name?: string
          start_verse?: number
          end_verse?: number
        }
      }
      user_progress: {
        Row: {
          id: number
          user_id: string
          last_verse_id: number
          updated_at: string
        }
        Insert: {
          id?: number
          user_id: string
          last_verse_id: number
          updated_at?: string
        }
        Update: {
          id?: number
          user_id?: string
          last_verse_id?: number
          updated_at?: string
        }
      }
      user_profiles: {
        Row: {
          id: string
          user_id: string
          username: string
          mobile: string | null
          reading_streak: number
          completions: number
          avg_time_spent: number
          last_verse_id: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          username: string
          mobile?: string | null
          reading_streak?: number
          completions?: number
          avg_time_spent?: number
          last_verse_id?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          username?: string
          mobile?: string | null
          reading_streak?: number
          completions?: number
          avg_time_spent?: number
          last_verse_id?: number | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}