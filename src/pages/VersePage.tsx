import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '../lib/store';
import VerseDetail from '../components/VerseDetail';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSwipeable } from 'react-swipeable';

const VersePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    verses, 
    fetchVerses, 
    updateUserProgress,
    updateVerse,
    deleteVerse,
    isLoading,
    user,
    getNextVerse,
    startReading,
    endReading,
    updateReadingStreak
  } = useAppStore();
  
  // Use a ref to track if progress has been updated for this verse
  const progressUpdatedRef = useRef(false);
  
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
  
  // Update user progress when viewing a verse - only once per verse
  useEffect(() => {
    const saveProgress = async () => {
      if (id && user && verses.length > 0 && !progressUpdatedRef.current) {
        await updateUserProgress(parseInt(id));
        await updateReadingStreak();
        progressUpdatedRef.current = true;
      }
    };
    
    saveProgress();
  }, [id, user, verses.length, updateUserProgress, updateReadingStreak]);
  
  // Reset the progress updated flag when the verse ID changes
  useEffect(() => {
    progressUpdatedRef.current = false;
  }, [id]);
  
  const handlePrevious = () => {
    const prevId = verseId > 1 ? verseId - 1 : 212; // Loop back to the last verse
    navigate(`/verse/${prevId}`);
  };
  
  const handleNext = () => {
    const nextId = verseId < 212 ? verseId + 1 : 1; // Loop back to the first verse
    navigate(`/verse/${nextId}`);
  };
  
  const handleDelete = async (id: number) => {
    await deleteVerse(id);
    navigate('/all-verses');
  };

  // Early returns after all hooks are defined
  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-600">Loading verse...</p>
      </div>
    );
  }
  
  if (!id || verses.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-600">Verse not found</p>
      </div>
    );
  }
  
  const verseId = parseInt(id);
  const verse = verses.find(v => v.id === verseId);
  
  if (!verse) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-600">Verse not found</p>
      </div>
    );
  }
  
  // Get the next verse to read
  const nextVerse = getNextVerse(verseId);
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-orange-800 dark:text-orange-200 hover:text-orange-600 hover:text-orange-400 transition-colors flex items-center"
        >
          <ArrowLeft className="mr-1 h-5 w-5" />
          Back
        </button>
        
        <div className="text-sm text-gray-600 dark:text-white">
          Verse {verseId} of 212
        </div>
      </div>
      
      <div {...swipeHandlers} className="touch-pan-y">
        <VerseDetail 
          verse={verse} 
          onUpdate={updateVerse}
          onDelete={handleDelete}
          isEditable={true}
        />
      </div>
      
      <div className="flex justify-between mt-8">
        <button
          onClick={handlePrevious}
          className="flex items-center bg-orange-100 text-orange-800 py-2 px-4 rounded-md hover:bg-orange-200 transition-colors"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Previous Verse
        </button>
        
        <button
          onClick={handleNext}
          className="flex items-center bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 transition-colors"
        >
          Next Verse
          <ArrowRight className="ml-2 h-5 w-5" />
        </button>
      </div>
      
      {user && (
        <div className="mt-6 bg-orange-50 dark:bg-orange-900 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
          <p className="text-center text-orange-800 dark:text-orange-200">
            Your progress has been saved. You can continue from verse {nextVerse?.id || 1} next time.
          </p>
        </div>
      )}

      <div className="mt-6 text-center text-gray-500 dark:text-white text-sm">
        <p>Swipe left or right to navigate between verses</p>
      </div>
    </div>
  );
};

export default VersePage;