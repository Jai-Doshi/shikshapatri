import React, { useEffect } from 'react';
import { useAppStore } from '../lib/store';
import { Link } from 'react-router-dom';
import { ArrowRight, User, ChevronRight } from 'lucide-react';
import VerseCard from '../components/VerseCard';

const ContinueReadingPage: React.FC = () => {
  const { 
    sections, 
    fetchSections, 
    userProgress, 
    fetchUserProgress,
    isLoading,
    user,
    getNextVerse,
    verses,
    fetchVerses,
    currentLanguage,
    lastSyncTimestamp
  } = useAppStore();

  // Fetch sections and verses on component mount
  // useEffect(() => {
  //   const loadData = async () => {
  //     await fetchSections();
  //     await fetchVerses();
  //   };
    
  //   loadData();
  // }, [fetchSections, fetchVerses]);
  
  // Separate useEffect for fetching user progress to avoid infinite loop
  // useEffect(() => {
  //   const loadUserProgress = async () => {
  //     if (user) {
  //       await fetchUserProgress();
  //     }
  //   };
    
  //   loadUserProgress();
  // }, [user, fetchUserProgress]);

  // Get the next verse to read
  const nextVerseId = userProgress && verses.length > 0 
    ? getNextVerse(userProgress.last_verse_id)?.id 
    : 1;
  
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-orange-900 dark:text-orange-200 mb-6">Continue Reading</h1>
      
      {/* User Authentication Message */}
      {!user && (
      <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md p-8 text-center border border-orange-200 dark:border-orange-800">
        <User className="h-12 w-12 mx-auto text-orange-600 dark:text-orange-400 mb-4" />
        <h2 className="text-2xl font-bold text-orange-800 dark:text-orange-200 mb-4">
          Sign in to Track Your Progress
        </h2>
        <p className="text-gray-700 dark:text-white mb-6">
          You need to sign in to track your reading progress. Create an account or sign in to continue.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center bg-orange-600 dark:bg-orange-400 text-white py-3 px-6 rounded-md hover:bg-orange-700 transition-colors font-medium"
        >
          Sign In <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
      )}
      
      {/* Current Reading Status */}
      {user && userProgress && nextVerseId && (
      <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md p-6 border border-orange-200 dark:border-orange-800 mt-8">
        <h2 className="text-xl font-bold text-orange-800 dark:text-orange-200 mb-4">Your Reading Progress</h2>
        <p className="text-gray-700 dark:text-white mb-6">
          You last read <span className="font-semibold">Verse {userProgress.last_verse_id}</span>. Continue with Verse {nextVerseId}. to progress in your journey.
        </p>
        <Link
          to={`/verse/${nextVerseId}`}
          className="inline-flex items-center bg-orange-600 dark:bg-orange-800 text-white dark:text-orange-200 py-3 px-4 rounded-md hover:bg-orange-700 transition-colors font-medium"
        >
          Continue to Verse {nextVerseId}. <ChevronRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
      )}
      
      {/* Up Next Section */}
      {user && userProgress && nextVerseId && (
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-orange-800 dark:text-orange-200 mb-4">Up Next</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => {
            const verseId = nextVerseId + index; // Start from the nextVerseId
            const verse = verses.find(v => v.id === verseId); // Find the actual verse
      
            return verse ? (
              <VerseCard key={verseId} verse={verse} currentLanguage={currentLanguage} />
            ) : null; // Only render if the verse exists
          })}
        </div>
      </div>
      )}
    </div>
  );
};

export default ContinueReadingPage;
