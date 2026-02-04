import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../lib/store';
import VerseDetail from '../components/VerseDetail';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSwipeable } from 'react-swipeable';

const MukhpathVersePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const {
        verses,
        fetchVerses,
        isLoading,
        getNextMukhpathVerse,
        startReading,
        endReading,
        updateReadingStreak
    } = useAppStore();

    // Add swipe handlers - moved before any conditional returns
    const swipeHandlers = useSwipeable({
        onSwipedLeft: () => handleNext(),
        onSwipedRight: () => handlePrevious(),
        preventScrollOnSwipe: true,
        trackMouse: true
    });

    // Start reading timer when component mounts
    useEffect(() => {
        startReading();
        return () => {
            endReading();
        };
    }, [startReading, endReading]);

    // Fetch verses on component mount
    useEffect(() => {
        const loadVerses = async () => {
            await fetchVerses();
        };

        loadVerses();
    }, [fetchVerses]);

    // Only update streak, not progress for specific verse ID as it might conflict with main verses
    useEffect(() => {
        const saveProgress = async () => {
            await updateReadingStreak();
        };

        saveProgress();
    }, [updateReadingStreak]);

    const handlePrevious = () => {
        // Basic navigation logic - in real app, find actual previous ID in the filtered list
        // For now assuming we just want a "smart" previous from the filtered list
        const mukhpathVerses = verses.filter(v => v.is_mukhpath);
        const currentIndex = mukhpathVerses.findIndex(v => v.id === verseId);

        if (currentIndex > 0) {
            navigate(`/mukhpath/${mukhpathVerses[currentIndex - 1].id}`);
        } else if (mukhpathVerses.length > 0) {
            navigate(`/mukhpath/${mukhpathVerses[mukhpathVerses.length - 1].id}`);
        }
    };

    const handleNext = () => {
        const mukhpathVerses = verses.filter(v => v.is_mukhpath);
        const currentIndex = mukhpathVerses.findIndex(v => v.id === verseId);

        if (currentIndex !== -1 && currentIndex < mukhpathVerses.length - 1) {
            navigate(`/mukhpath/${mukhpathVerses[currentIndex + 1].id}`);
        } else if (mukhpathVerses.length > 0) {
            navigate(`/mukhpath/${mukhpathVerses[0].id}`);
        }
    };

    // Early returns after all hooks are defined
    if (isLoading) {
        return (
            <div className="max-w-4xl mx-auto text-center py-12">
                <p className="text-gray-600">Loading mukhpath...</p>
            </div>
        );
    }

    const mukhpathVerses = verses.filter(v => v.is_mukhpath);

    if (!id || mukhpathVerses.length === 0) {
        return (
            <div className="max-w-4xl mx-auto text-center py-12">
                <p className="text-gray-600">Mukhpath not found</p>
            </div>
        );
    }

    const verseId = parseInt(id);
    const verse = mukhpathVerses.find(v => v.id === verseId);

    if (!verse) {
        return (
            <div className="max-w-4xl mx-auto text-center py-12">
                <p className="text-gray-600">Mukhpath not found</p>
            </div>
        );
    }

    // Get the next verse to read
    const nextVerse = getNextMukhpathVerse(verseId);

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <button
                    onClick={() => navigate('/mukhpath')}
                    className="text-orange-800 dark:text-orange-200 hover:text-orange-600 hover:text-orange-400 transition-colors flex items-center"
                >
                    <ArrowLeft className="mr-1 h-5 w-5" />
                    Back to Mukhpath
                </button>

                <div className="text-sm text-gray-600 dark:text-white">
                    Mukhpath {mukhpathVerses.findIndex(v => v.id === verseId) + 1}
                </div>
            </div>

            <div {...swipeHandlers} className="touch-pan-y">
                <VerseDetail
                    verse={verse}
                    isEditable={false} // Disable editing for now as we didn't implement updateMukhpathVerse
                />
            </div>

            <div className="flex justify-between mt-8">
                <button
                    onClick={handlePrevious}
                    className="flex items-center bg-orange-100 text-orange-800 py-2 px-4 rounded-md hover:bg-orange-200 transition-colors"
                >
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Previous
                </button>

                <button
                    onClick={handleNext}
                    className="flex items-center bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 transition-colors"
                >
                    Next
                    <ArrowRight className="ml-2 h-5 w-5" />
                </button>
            </div>

            <div className="mt-6 text-center text-gray-500 dark:text-white text-sm">
                <p>Swipe left or right to navigate between mukhpath</p>
            </div>
        </div>
    );
};

export default MukhpathVersePage;
