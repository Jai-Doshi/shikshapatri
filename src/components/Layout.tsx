import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Book, BookOpen, Home, List, BookMarked, Info, User, Languages, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../lib/store';
import UserMenu from './UserMenu';
import ThemeToggle from './ThemeToggle';
import LanguageModal from './LanguageModal';

const Layout: React.FC = () => {
  const { user, theme, toggleLanguageModal } = useAppStore();
  const location = useLocation();
  const [isVersesDropdownOpen, setIsVersesDropdownOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsVersesDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={`min-h-screen bg-gradient-to-b from-amber-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 flex flex-col`}>
      <header className="bg-orange-800 dark:bg-orange-950 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <Book className="h-8 w-8" />
            <h1 className="text-2xl font-bold font-serif">શિક્ષાપત્રી</h1>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className={`hover:text-orange-200 transition-colors font-medium ${location.pathname === '/' ? 'text-orange-200' : ''}`}>
              Home
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsVersesDropdownOpen(!isVersesDropdownOpen)}
                className={`flex items-center hover:text-orange-200 transition-colors font-medium ${location.pathname.includes('verses') || location.pathname.includes('mukhpath') ? 'text-orange-200' : ''
                  }`}
              >
                Verses
                <svg className={`ml-1 h-4 w-4 transform transition-transform ${isVersesDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isVersesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-orange-900 rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <Link
                    to="/all-verses"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-orange-100 dark:hover:bg-orange-800"
                    onClick={() => setIsVersesDropdownOpen(false)}
                  >
                    All Verses
                  </Link>
                  <Link
                    to="/mukhpath"
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-orange-100 dark:hover:bg-orange-800"
                    onClick={() => setIsVersesDropdownOpen(false)}
                  >
                    મુખપાઠ
                  </Link>
                </div>
              )}
            </div>
            <Link to="/continue-reading" className={`hover:text-orange-200 transition-colors font-medium ${location.pathname === '/continue-reading' ? 'text-orange-200' : ''}`}>
              Continue Reading
            </Link>
            <Link to="/about" className={`hover:text-orange-200 transition-colors font-medium ${location.pathname === '/about' ? 'text-orange-200' : ''}`}>
              About
            </Link>

            <button
              onClick={toggleLanguageModal}
              className="p-2 rounded-full hover:bg-orange-700 transition-colors flex items-center"
              title="Change Language"
            >
              <Languages className="h-6 w-6 text-white" />
            </button>

            <ThemeToggle />

            {user ? (
              <UserMenu />
            ) : (
              <Link to="/login" className="bg-orange-600 dark:bg-orange-700 text-white py-2 px-4 rounded-md hover:bg-orange-700 dark:hover:bg-orange-600 transition-colors flex items-center">
                <User className="mr-2 h-4 w-4" />
                Login
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleLanguageModal}
              className="p-2 rounded-full hover:bg-orange-700 transition-colors"
              title="Change Language"
            >
              <Languages className="h-6 w-6 text-white" />
            </button>
            <ThemeToggle />
            {user ? (
              <UserMenu />
            ) : (
              <Link
                to="/login"
                className="bg-orange-600 dark:bg-orange-700 text-white py-2 px-4 rounded-md hover:bg-orange-700 dark:hover:bg-orange-600 transition-colors flex items-center"
              >
                <User className="mr-2 h-4 w-4" />
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-6 pb-20 md:pb-6">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-orange-800 dark:bg-orange-950 text-white shadow-lg z-10">
        <div className="flex justify-around items-center">
          <Link to="/" className={`flex flex-col items-center py-3 px-2 ${location.pathname === '/' ? 'text-orange-200' : ''}`}>
            <Home className="h-6 w-6" />
            <span className="text-xs mt-1">Home</span>
          </Link>
          <Link to="/all-verses" className={`flex flex-col items-center py-3 px-2 ${location.pathname === '/all-verses' ? 'text-orange-200' : ''}`}>
            <List className="h-6 w-6" />
            <span className="text-xs mt-1">Verses</span>
          </Link>
          <Link to="/mukhpath" className={`flex flex-col items-center py-3 px-2 ${location.pathname === '/mukhpath' ? 'text-orange-200' : ''}`}>
            <FileText className="h-6 w-6" />
            <span className="text-xs mt-1">Mukhpath</span>
          </Link>
          <Link to="/continue-reading" className={`flex flex-col items-center py-3 px-2 ${location.pathname === '/continue-reading' ? 'text-orange-200' : ''}`}>
            <BookMarked className="h-6 w-6" />
            <span className="text-xs mt-1">Continue</span>
          </Link>
          <Link to="/about" className={`flex flex-col items-center py-3 px-2 ${location.pathname === '/about' ? 'text-orange-200' : ''}`}>
            <Info className="h-6 w-6" />
            <span className="text-xs mt-1">About</span>
          </Link>
        </div>
      </div>

      <footer className="bg-orange-900 dark:bg-orange-950 text-white py-6 hidden md:block">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center mb-4">
            <BookOpen className="h-6 w-6 mr-2" />
            <span className="text-lg font-serif">Shikshapatri</span>
          </div>
          <p className="text-orange-200">
            The divine teachings of Lord Swaminarayan
          </p>
          <p className="mt-4 text-sm text-orange-300">
            &copy; {new Date().getFullYear()} Shikshapatri App. All rights reserved.
          </p>
        </div>
      </footer>

      <LanguageModal />
    </div>
  );
};

export default Layout;