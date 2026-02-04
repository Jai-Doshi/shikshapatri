import React, { useEffect } from 'react';
import { useAppStore } from '../lib/store';
import { Book } from 'lucide-react';

const SplashScreen: React.FC = () => {
  const { isSplashScreenVisible, dismissSplashScreen } = useAppStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      dismissSplashScreen();
    }, 2500);

    return () => clearTimeout(timer); // Clean up the timer
  }, [dismissSplashScreen]);

  if (!isSplashScreenVisible) {
    return null; // Don't render anything if splash screen is dismissed
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-amber-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="animate-bounce mb-4">
          <Book className="h-16 w-16 text-orange-800 dark:text-orange-200" />
        </div>
        {/* GIF Section */}
        <div className="mb-4">
          <img
            src="/preloader.gif" // Replace with your GIF path
            alt="Splash screen animation"
            className="h-50 w-30 mx-auto"
          />
        </div>
        <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-100 mb-4 font-serif">
          શિક્ષાપત્રી
        </h1>
        <p className="text-orange-800 dark:text-orange-200">
          The divine teachings of Lord Swaminarayan
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
