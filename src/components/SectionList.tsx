import React from 'react';
import { Database } from '../types/supabase';
import { Link } from 'react-router-dom';
import { ChevronRight, Bookmark } from 'lucide-react';

type Section = Database['public']['Tables']['sections']['Row'];

interface SectionListProps {
  sections: Section[];
  currentVerseId?: number;
}

const SectionList: React.FC<SectionListProps> = ({ sections, currentVerseId }) => {
  return (
    <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md overflow-hidden border border-orange-200 dark:border-orange-800">
      <div className="bg-orange-800 text-white dark:text-orange-200 px-4 py-3">
        <h2 className="text-xl font-bold">Sections</h2>
      </div>
      <div className="divide-y divide-orange-100 dark:divide-white">
        {sections.map((section) => {
          const isCurrentSection = currentVerseId && 
            currentVerseId >= section.start_verse && 
            currentVerseId <= section.end_verse;
            
          return (
            <Link
              key={section.id}
              to={`/section/${section.id}`}
              className={`flex items-center justify-between p-4 hover:bg-orange-50 hover:bg-orange-800 transition-colors ${
                isCurrentSection ? 'bg-orange-100 dark:bg-orange-800' : ''
              }`}
            >
              <div className="flex items-center">
                {isCurrentSection && (
                  <Bookmark className="h-5 w-5 text-orange-600 dark:text-orange-400 mr-2" />
                )}
                <div>
                  <h3 className="font-medium text-orange-900 dark:text-orange-200">{section.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-white">
                    Verses {section.start_verse} - {section.end_verse}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-orange-500 dark:text-orange-white" />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default SectionList;