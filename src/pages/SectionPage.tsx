import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../lib/store';
import VerseCard from '../components/VerseCard';
import { ArrowLeft } from 'lucide-react';

const SectionPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    verses, 
    sections,
    fetchVerses, 
    fetchSections,
    currentLanguage,
    isLoading 
  } = useAppStore();
  
  useEffect(() => {
    fetchVerses();
    fetchSections();
  }, [fetchVerses, fetchSections]);
  
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-600">Loading section...</p>
      </div>
    );
  }
  
  if (!id || sections.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-600">Section not found</p>
      </div>
    );
  }
  
  const sectionId = parseInt(id);
  const section = sections.find(s => s.id === sectionId);
  
  if (!section) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-600">Section not found</p>
      </div>
    );
  }
  
  const sectionVerses = verses.filter(v => v.section_id === sectionId);
  
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-orange-800 dark:text-orange-200 hover:text-orange-600 dark:hover:text-orange-400 transition-colors flex items-center"
        >
          <ArrowLeft className="mr-1 h-5 w-5" />
          Back
        </button>
      </div>
      
      <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md p-6 border border-orange-200 dark:border-orange-800 mb-8">
        <h1 className="text-2xl font-bold text-orange-800 dark:text-orange-200 mb-2">
          {section.name}
        </h1>
        <p className="text-gray-700 dark:text-white">
          Verses {section.start_verse} - {section.end_verse}
        </p>
      </div>
      
      {sectionVerses.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-orange-900 rounded-lg shadow-md">
          <p className="text-gray-600 dark:text-white">No verses found in this section.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectionVerses.map(verse => (
            <VerseCard 
              key={verse.id} 
              verse={verse} 
              currentLanguage={currentLanguage}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SectionPage;