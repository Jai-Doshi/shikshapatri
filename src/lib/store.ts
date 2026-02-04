import { create } from 'zustand';
import { supabase } from './supabase';
import { Database } from '../types/supabase';
import { User } from '@supabase/supabase-js';
import { persist } from 'zustand/middleware';

type Verse = Database['public']['Tables']['verses']['Row'];
type Section = Database['public']['Tables']['sections']['Row'];
type UserProgress = Database['public']['Tables']['user_progress']['Row'];
type UserProfile = Database['public']['Tables']['user_profiles']['Row'];
type Theme = 'light' | 'dark';
type Language = 'english' | 'gujarati' | 'hindi';

interface AppState {
  verses: Verse[];
  sections: Section[];
  currentVerse: Verse | null;
  userProgress: UserProgress | null;
  userProfile: UserProfile | null;
  currentLanguage: Language;
  theme: Theme;
  isLoading: boolean;
  error: string | null;
  user: User | null;
  lastSyncTimestamp: number | null;
  isSplashScreenVisible: boolean;
  splashScreenDismissed: boolean;
  isLanguageModalOpen: boolean;
  readingStartTime: number | null;

  // Actions
  fetchVerses: () => Promise<void>;
  fetchSections: () => Promise<void>;
  fetchUserProgress: () => Promise<void>;
  fetchUserProfile: () => Promise<void>;
  updateUserProgress: (verseId: number) => Promise<void>;
  updateUserProfile: (profile: Partial<UserProfile>) => Promise<void>;
  setCurrentVerse: (verse: Verse | null) => void;
  setCurrentLanguage: (language: Language) => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  addVerse: (verse: Omit<Verse, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateVerse: (id: number, verse: Partial<Verse>) => Promise<void>;
  deleteVerse: (id: number) => Promise<void>;
  setUser: (user: User | null) => void;
  signOut: () => Promise<void>;
  getNextVerse: (currentVerseId: number) => Verse | null;
  getNextMukhpathVerse: (currentVerseId: number) => Verse | null;
  syncData: () => Promise<void>;
  dismissSplashScreen: () => void;
  toggleLanguageModal: () => void;
  startReading: () => void;
  endReading: () => Promise<void>;
  updateReadingStreak: () => Promise<void>;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      verses: [],
      sections: [],
      currentVerse: null,
      userProgress: null,
      userProfile: null,
      currentLanguage: 'english',
      theme: 'light',
      isLoading: false,
      error: null,
      user: null,
      lastSyncTimestamp: null,
      splashScreenDismissed: false,
      isLanguageModalOpen: false,
      readingStartTime: null,

      fetchVerses: async () => {
        set({ isLoading: true, error: null });
        try {
          const { verses } = get();
          if (verses.length > 0 && !navigator.onLine) {
            set({ isLoading: false });
            return;
          }

          const { data, error } = await supabase
            .from('verses')
            .select('*')
            .order('id', { ascending: true });

          if (error) throw error;
          set({ verses: data || [], isLoading: false, lastSyncTimestamp: Date.now() });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      fetchSections: async () => {
        set({ isLoading: true, error: null });
        try {
          const { sections } = get();
          if (sections.length > 0 && !navigator.onLine) {
            set({ isLoading: false });
            return;
          }

          const { data, error } = await supabase
            .from('sections')
            .select('*')
            .order('id', { ascending: true });

          if (error) throw error;
          set({ sections: data || [], isLoading: false, lastSyncTimestamp: Date.now() });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      fetchUserProgress: async () => {
        const { user } = get();

        if (!user) {
          return;
        }

        set({ isLoading: true, error: null });

        try {
          if (!navigator.onLine) {
            set({ isLoading: false });
            return;
          }

          const { data, error } = await supabase
            .from('user_progress')
            .select('*')
            .eq('user_id', user.id)
            .maybeSingle();

          if (error && error.code !== 'PGRST116') throw error;
          set({ userProgress: data || null, isLoading: false, lastSyncTimestamp: Date.now() });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      fetchUserProfile: async () => {
        const { user } = get();

        if (!user) {
          return;
        }

        set({ isLoading: true, error: null });

        try {
          if (!navigator.onLine) {
            set({ isLoading: false });
            return;
          }

          const { data, error } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('user_id', user.id)
            .single();

          if (error) throw error;
          set({ userProfile: data || null, isLoading: false, lastSyncTimestamp: Date.now() });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      updateUserProfile: async (profile: Partial<UserProfile>) => {
        const { user } = get();

        if (!user) {
          return;
        }

        set({ isLoading: true, error: null });

        try {
          const { data, error } = await supabase
            .from('user_profiles')
            .update(profile)
            .eq('user_id', user.id)
            .select()
            .single();

          if (error) throw error;
          set({ userProfile: data, isLoading: false, lastSyncTimestamp: Date.now() });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      updateUserProgress: async (verseId: number) => {
        const { user, verses, userProfile, updateUserProfile, fetchUserProfile, updateReadingStreak } = get();

        if (!user) return;

        set({ isLoading: true, error: null });

        try {
          // First update the reading streak
          await updateReadingStreak();

          // Then update the progress
          const { error: progressError } = await supabase
            .from('user_progress')
            .upsert({
              user_id: user.id,
              last_verse_id: verseId,
              updated_at: new Date().toISOString()
            }, { onConflict: 'user_id' })
            .select()
            .single();

          if (progressError) throw progressError;

          // Update completions if needed
          if (verseId === verses.length && userProfile) {
            await updateUserProfile({
              ...userProfile,
              completions: (userProfile.completions || 0) + 1,
              last_verse_id: verseId
            });
          } else if (userProfile) {
            await updateUserProfile({
              ...userProfile,
              last_verse_id: verseId
            });
          }

          // Refresh profile to reflect updates
          await fetchUserProfile();

        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      setCurrentVerse: (verse) => {
        set({ currentVerse: verse });
      },

      setCurrentLanguage: (language) => {
        set({ currentLanguage: language });
      },

      setTheme: (theme) => {
        set({ theme });
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },

      toggleTheme: () => {
        const { theme } = get();
        const newTheme = theme === 'light' ? 'dark' : 'light';
        get().setTheme(newTheme);
      },

      addVerse: async (verse) => {
        set({ isLoading: true, error: null });
        try {
          const { error } = await supabase
            .from('verses')
            .insert({
              ...verse,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            });

          if (error) throw error;

          await get().fetchVerses();
          set({ isLoading: false });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      updateVerse: async (id, verse) => {
        set({ isLoading: true, error: null });
        try {
          const { error } = await supabase
            .from('verses')
            .update({
              ...verse,
              updated_at: new Date().toISOString()
            })
            .eq('id', id);

          if (error) throw error;

          await get().fetchVerses();
          set({ isLoading: false });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      deleteVerse: async (id) => {
        set({ isLoading: true, error: null });
        try {
          const { error } = await supabase
            .from('verses')
            .delete()
            .eq('id', id);

          if (error) throw error;

          await get().fetchVerses();
          set({ isLoading: false });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      setUser: (user) => {
        set({ user });
        if (user) {
          get().fetchUserProfile();
        }
      },

      signOut: async () => {
        try {
          const { error } = await supabase.auth.signOut();
          if (error) throw error;
          set({ user: null, userProgress: null, userProfile: null });
        } catch (error) {
          set({ error: (error as Error).message });
        }
      },

      getNextVerse: (currentVerseId) => {
        const { verses } = get();
        if (verses.length === 0) return null;

        const currentIndex = verses.findIndex(v => v.id === currentVerseId);
        if (currentIndex === -1) return verses[0];

        const nextIndex = (currentIndex + 1) % verses.length;
        return verses[nextIndex];
      },

      getNextMukhpathVerse: (currentVerseId) => {
        const { verses } = get();
        const mukhpathVerses = verses.filter(v => v.is_mukhpath);
        if (mukhpathVerses.length === 0) return null;

        const currentIndex = mukhpathVerses.findIndex(v => v.id === currentVerseId);
        // If current verse is not in mukhpath list (shouldn't happen if logic is correct), return first
        if (currentIndex === -1) return mukhpathVerses[0];

        const nextIndex = (currentIndex + 1) % mukhpathVerses.length;
        return mukhpathVerses[nextIndex];
      },

      syncData: async () => {
        const { user } = get();

        if (!navigator.onLine) {
          return;
        }

        set({ isLoading: true });

        try {
          await get().fetchVerses();
          await get().fetchSections();

          if (user) {
            await get().fetchUserProgress();
            await get().fetchUserProfile();
          }

          set({ isLoading: false, lastSyncTimestamp: Date.now() });
        } catch (error) {
          set({ error: (error as Error).message, isLoading: false });
        }
      },

      isSplashScreenVisible: true,
      dismissSplashScreen: () => {
        set({ isSplashScreenVisible: false });
      },

      toggleLanguageModal: () => {
        set((state) => ({ isLanguageModalOpen: !state.isLanguageModalOpen }));
      },

      startReading: () => {
        set({ readingStartTime: Date.now() });
      },

      endReading: async () => {
        const { readingStartTime, userProfile, updateUserProfile } = get();
        if (!readingStartTime || !userProfile) return;

        const now = Date.now();
        const readingTimeMinutes = Math.floor((now - readingStartTime) / 60000);
        const totalReadingMinutes = (userProfile.avg_time_spent || 0) + readingTimeMinutes;

        await updateUserProfile({
          avg_time_spent: totalReadingMinutes
        });

        set({ readingStartTime: null });
      },

      updateReadingStreak: async () => {
        const { userProfile } = get();
        if (!userProfile) return;

        // Get current profile to ensure we have the latest data
        const { data: currentProfile } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('user_id', userProfile.user_id)
          .single();

        if (!currentProfile) return;

        const toDateStr = (date: string | Date) => new Date(date).toISOString().split('T')[0];
        const todayStr = toDateStr(new Date());
        const lastReadStr = currentProfile.updated_at ? toDateStr(currentProfile.updated_at) : null;

        // Only update streak if we haven't already read today
        if (lastReadStr !== todayStr) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = toDateStr(yesterday);

          let newStreak = currentProfile.reading_streak || 0;
          if (lastReadStr === yesterdayStr) {
            // If last read was yesterday, increment streak
            newStreak += 1;
          } else {
            // If we missed a day, start new streak
            newStreak = 1;
          }

          // Update the streak first, before any other updates
          const { error } = await supabase
            .from('user_profiles')
            .update({
              reading_streak: newStreak,
              updated_at: new Date().toISOString(),
            })
            .eq('user_id', userProfile.user_id);

          if (error) {
            console.error("Failed to update reading streak:", error);
          }
        }
      }
    }),
    {
      name: 'shikshapatri-storage',
      partialize: (state) => ({
        verses: state.verses,
        sections: state.sections,
        userProgress: state.userProgress,
        userProfile: state.userProfile,
        currentLanguage: state.currentLanguage,
        theme: state.theme,
        user: state.user,
        lastSyncTimestamp: state.lastSyncTimestamp,
        splashScreenDismissed: state.splashScreenDismissed
      }),
    }
  )
);

// Add online/offline event listeners to sync data
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    useAppStore.getState().syncData();
  });

  // Initialize theme from store
  const theme = useAppStore.getState().theme;
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  }
}