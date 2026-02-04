import React, { useEffect, useState } from 'react';
import { useAppStore } from '../lib/store';
import VerseCard from '../components/VerseCard';
import { Plus, Search } from 'lucide-react';
import AddVerseForm from '../components/AddVerseForm';

const AllVersesPage: React.FC = () => {
  const { 
    verses, 
    sections,
    fetchVerses, 
    fetchSections,
    currentLanguage,
    isLoading 
  } = useAppStore();
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState<number | 'all'>('all');
  
  useEffect(() => {
    fetchVerses();
    fetchSections();
  }, [fetchVerses, fetchSections]);
  
  const filteredVerses = verses.filter(verse => {
    const matchesSearch = searchTerm === '' || 
      verse.english_text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      verse.gujarati_text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      verse.id.toString().includes(searchTerm);
      
    const matchesSection = selectedSection === 'all' || verse.section_id === selectedSection;
    
    return matchesSearch && matchesSection;
  });
  
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-900 dark:text-orange-200 mb-4 md:mb-0">
          All Verses
        </h1>
        
        {/* <button
          onClick={() => setShowAddForm(true)}
          className="bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 transition-colors flex items-center"
        >
          <Plus className="mr-2 h-5 w-5" />
          Add New Verse
        </button> */}
      </div>
      
      {showAddForm && (
        <div className="mb-8">
          <AddVerseForm 
            sections={sections}
            onCancel={() => setShowAddForm(false)}
          />
        </div>
      )}
      
      <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md p-4 mb-8 border border-orange-200 dark:border-orange-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search verses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:bg-orange-950 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
          
          <div>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 dark:bg-orange-950 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="all">All Sections</option>
              {sections.map(section => (
                <option key={section.id} value={section.id}>
                  {section.name} (Verses {section.start_verse}-{section.end_verse})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      
      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading verses...</p>
        </div>
      ) : filteredVerses.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-orange-200 rounded-lg shadow-md">
          <p className="text-gray-600 dark:text-white">No verses found matching your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVerses.map(verse => (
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

export default AllVersesPage;