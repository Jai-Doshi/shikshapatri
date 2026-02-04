import React, { useEffect, useState } from 'react';
import { useAppStore } from '../lib/store';
import VerseCard from '../components/VerseCard';
import { Search } from 'lucide-react';

const MukhpathPage: React.FC = () => {
    const {
        verses,
        sections,
        fetchVerses,
        fetchSections,
        currentLanguage,
        isLoading
    } = useAppStore();

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSection, setSelectedSection] = useState<number | 'all'>('all');

    useEffect(() => {
        fetchVerses();
        fetchSections();
    }, [fetchVerses, fetchSections]);

    const mukhpathVerses = verses.filter(v => v.is_mukhpath);

    const filteredVerses = mukhpathVerses.filter(verse => {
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
                    Mukhpath
                </h1>
            </div>

            <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md p-4 mb-8 border border-orange-200 dark:border-orange-800">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search mukhpath..."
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
                    <p className="text-gray-600">Loading mukhpath...</p>
                </div>
            ) : filteredVerses.length === 0 ? (
                <div className="text-center py-12 bg-white dark:bg-orange-200 rounded-lg shadow-md">
                    <p className="text-gray-600 dark:text-white">No mukhpath found matching your search criteria.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredVerses.map(verse => (
                        <VerseCard
                            key={verse.id}
                            verse={verse}
                            currentLanguage={currentLanguage}
                            linkPrefix="/mukhpath"
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default MukhpathPage;
