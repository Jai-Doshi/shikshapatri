import React from 'react';
import { Database } from '../types/supabase';
import { useNavigate } from 'react-router-dom';
import { BookOpen, FileText } from 'lucide-react';

type Verse = Database['public']['Tables']['verses']['Row'];

interface VerseCardProps {
  verse: Verse;
  currentLanguage: 'english' | 'gujarati' | 'hindi';
  linkPrefix?: string;
}

const VerseCard: React.FC<VerseCardProps> = ({ verse, currentLanguage, linkPrefix = '/verse' }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`${linkPrefix}/${verse.id}`);
  };

  const verseText = currentLanguage === 'english'
    ? verse.english_text
    : currentLanguage === 'gujarati'
      ? verse.gujarati_text
      : verse.hindi_text;

  return (
    <div
      className="bg-white dark:bg-orange-900 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer border border-orange-200 dark:border-orange-800"
      onClick={handleClick}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-orange-800 dark:text-orange-200">Verse {verse.id}</h3>
          <div className="flex items-center space-x-2">
            {verse.is_mukhpath && (
              <div className="flex items-center text-orange-600 dark:text-orange-400" title="Mukhpath">
                <FileText className="h-5 w-5" />
              </div>
            )}
            <BookOpen className="h-5 w-5 text-orange-600 dark:text-orange-400" />
          </div>
        </div>
        <p className="text-gray-700 dark:text-white line-clamp-3">
          {verseText}
        </p>
      </div>
      <div className="bg-orange-100 dark:text-orange-600 px-4 py-2 text-sm text-orange-800 dark:text-orange-200 font-medium">
        Click to read full verse
      </div>
    </div>
  );
};

export default VerseCard;