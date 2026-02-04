import React, { useEffect } from 'react';
import { useAppStore } from '../lib/store';
import SectionList from '../components/SectionList';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, User, Download } from 'lucide-react';

const HomePage: React.FC = () => {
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
    lastSyncTimestamp
  } = useAppStore();
  
  // Fetch sections and verses on component mount
  useEffect(() => {
    const loadData = async () => {
      await fetchSections();
      await fetchVerses();
    };
    
    loadData();
  }, [fetchSections, fetchVerses]);
  
  // Separate useEffect for fetching user progress to avoid infinite loop
  useEffect(() => {
    const loadUserProgress = async () => {
      if (user) {
        await fetchUserProgress();
      }
    };
    
    loadUserProgress();
  }, [user, fetchUserProgress]);
  
  // Get the next verse to read
  const nextVerseId = userProgress && verses.length > 0 
    ? getNextVerse(userProgress.last_verse_id)?.id 
    : 1;
  
  // Check if the app is installed
  const [isInstalled, setIsInstalled] = React.useState(false);
  
  React.useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }
  }, []);
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-300 mb-4 font-serif">
          શિક્ષાપત્રી
        </h1>
        <p className="text-xl text-orange-800 dark:text-orange-200 mb-6">
          The divine teachings of Lord Swaminarayan
        </p>
        <div className="flex justify-center">
          <div className="w-24 h-1 bg-orange-500 rounded-full"></div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="md:col-span-2">
          <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md overflow-hidden border border-orange-200 dark:border-orange-800 h-full">
            <div className="bg-orange-800 text-white dark:text-orange-200 px-6 py-4">
              <h2 className="text-xl font-bold">Welcome to Shikshapatri</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-700 dark:text-white mb-4">
                The Shikshapatri is a religious text consisting of 212 verses, written in Sanskrit by Lord Swaminarayan in 1826. It provides moral, social, and spiritual guidance for daily life.
              </p>
              
              {!isInstalled && (
                <div className="bg-orange-50 dark:bg-orange-900 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-6">
                  <h3 className="text-lg font-medium text-orange-800 dark:text-orange-200 mb-2 flex items-center">
                    <Download className="h-5 w-5 mr-2" />
                    Install this app
                  </h3>
                  <p className="text-gray-700 dark:text-white mb-3">
                    Install this app on your device to read Shikshapatri offline and get a better experience.
                  </p>
                </div>
              )}
              
              {!user && (
                <div className="bg-orange-50 dark:bg-orange-900 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-6">
                  <h3 className="text-lg font-medium text-orange-800 dark:text-orange-200 mb-2">
                    Sign in to track your progress
                  </h3>
                  <p className="text-gray-700 dark:text-white mb-3">
                    Create an account to save your reading progress and continue where you left off.
                  </p>
                  <Link 
                    to="/login"
                    className="inline-flex items-center text-orange-600 dark:text-orange-400 hover:text-orange-800 dark:hover:text-orange-200 font-medium"
                  >
                    <User className="mr-2 h-4 w-4" />
                    Sign in or create account <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              )}
              
              {user && userProgress && nextVerseId && (
                <div className="bg-orange-50 dark:bg-orange-900 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-6">
                  <h3 className="text-lg font-medium text-orange-800 dark:text-orange-200 mb-2">
                    Continue Your Reading
                  </h3>
                  <p className="text-gray-700 dark:text-white mb-3">
                    You last read Verse {userProgress.last_verse_id}. Continue with Verse {nextVerseId}.
                  </p>
                  <Link 
                    to={`/verse/${nextVerseId}`}
                    className="inline-flex items-center text-orange-600 dark:text-orange-400 hover:text-orange-800 dark:hover:text-orange-200 font-medium"
                  >
                    Continue Reading <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <Link
                  to="/all-verses"
                  className="flex-1 bg-orange-600 dark:bg-orange-800 text-white py-3 px-4 rounded-md hover:bg-orange-700 transition-colors text-center font-medium flex items-center justify-center"
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  Browse All Verses
                </Link>
                <Link
                  to="/continue-reading"
                  className="flex-1 bg-orange-100 text-orange-800 py-3 px-4 rounded-md hover:bg-orange-200 transition-colors text-center font-medium"
                >
                  Continue Reading
                </Link>
              </div>
              
              {lastSyncTimestamp && (
                <p className="text-xs text-gray-500 dark:text-white mt-4 text-center">
                  Last synced: {new Date(lastSyncTimestamp).toLocaleString()}
                </p>
              )}
            </div>
          </div>
        </div>
        
        <div className="hidden md:block">
          {isLoading ? (
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p>Loading sections...</p>
            </div>
          ) : (
            <SectionList 
              sections={sections} 
              currentVerseId={userProgress?.last_verse_id}
            />
          )}
        </div>
      </div>
      
      <div className="bg-orange-50 dark:bg-orange-900 rounded-lg p-6 border border-orange-200 dark:border-orange-800 mb-8">
        <h2 className="text-2xl font-bold text-orange-800 dark:text-orange-200 mb-4 font-serif">
          About Shikshapatri
        </h2>
        <p className="text-gray-700 dark:text-white mb-4">
          The Shikshapatri was written by Lord Swaminarayan as a code of conduct for his followers. It contains 212 Sanskrit verses that provide guidance on moral, social, and spiritual aspects of life.
        </p>
        <p className="text-gray-700 dark:text-white">
          This app allows you to read, listen to, and study these divine teachings in both English and Gujarati languages.
        </p>
      </div>
    </div>
  );
};

export default HomePage;