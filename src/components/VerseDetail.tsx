import React, { useState, useEffect } from 'react';
import { Database } from '../types/supabase';
import { useAppStore } from '../lib/store';
import { Play, Pause, Edit, Trash2, Save, X, FileText } from 'lucide-react';
import axios from 'axios';

type Verse = Database['public']['Tables']['verses']['Row'];

interface VerseDetailProps {
  verse: Verse;
  onUpdate?: (id: number, verse: Partial<Verse>) => Promise<void>;
  onDelete?: (id: number) => Promise<void>;
  isEditable?: boolean;
}

const VerseDetail: React.FC<VerseDetailProps> = ({
  verse,
  onUpdate,
  onDelete,
  isEditable = false
}) => {
  const { currentLanguage, setCurrentLanguage } = useAppStore();
  const [isEditing, setIsEditing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [editedVerse, setEditedVerse] = useState<Partial<Verse>>({
    english_text: verse.english_text,
    gujarati_text: verse.gujarati_text,
    hindi_text: verse.hindi_text,
    image_url: verse.image_url
  });

  // Reset form and cleanup audio when verse changes
  useEffect(() => {
    setEditedVerse({
      english_text: verse.english_text,
      gujarati_text: verse.gujarati_text,
      hindi_text: verse.hindi_text,
      image_url: verse.image_url
    });
    setIsEditing(false);

    // Cleanup existing audio
    if (audio) {
      audio.pause();
      setIsPlaying(false);
      setAudio(null);
    }
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
  }, [verse]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audio) {
        audio.pause();
        setAudio(null);
      }
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
      }
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedVerse(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdate) {
      await onUpdate(verse.id, editedVerse);
      setIsEditing(false);
    }
  };

  const handleDelete = async () => {
    if (onDelete && window.confirm('Are you sure you want to delete this verse?')) {
      await onDelete(verse.id);
    }
  };

  const toggleAudio = async () => {
    try {
      // If audio exists and is playing, pause it
      if (audio && isPlaying) {
        audio.pause();
        setIsPlaying(false);
        return;
      }

      // If audio exists but is paused, resume it
      if (audio && !isPlaying) {
        audio.play();
        setIsPlaying(true);
        return;
      }

      // If no audio exists, fetch and create new audio
      const text = currentLanguage === 'english'
        ? verse.english_text
        : currentLanguage === 'gujarati'
          ? verse.gujarati_text
          : verse.hindi_text;
      const lang = currentLanguage === 'english'
        ? 'en-IN'
        : currentLanguage === 'gujarati'
          ? 'gu-IN'
          : 'hi-IN';

      if (!text) {
        console.error("Error: No text provided for TTS");
        return;
      }

      const response = await axios.get(`https://jai14-voiceassistance.hf.space/tts`, {
        params: { text, lang },
        responseType: 'blob'
      });

      if (response.status === 200) {
        // Clean up previous audio URL if it exists
        if (audioUrl) {
          URL.revokeObjectURL(audioUrl);
        }

        const newAudioUrl = URL.createObjectURL(response.data);
        setAudioUrl(newAudioUrl);

        const newAudio = new Audio(newAudioUrl);

        // Set up event listeners
        newAudio.addEventListener('ended', () => {
          setIsPlaying(false);
        });

        newAudio.addEventListener('error', (e) => {
          console.error("Audio playback error:", e);
          setIsPlaying(false);
          setAudio(null);
          if (newAudioUrl) {
            URL.revokeObjectURL(newAudioUrl);
            setAudioUrl(null);
          }
        });

        await newAudio.play();
        setAudio(newAudio);
        setIsPlaying(true);
      } else {
        console.error("Server returned status:", response.status);
      }
    } catch (error) {
      console.error("Audio fetch/play error:", error);
      setIsPlaying(false);
      setAudio(null);
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
      }
    }
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 border border-orange-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-orange-800">Edit Verse {verse.id}</h2>
          <button
            onClick={() => setIsEditing(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              English Text
            </label>
            <textarea
              name="english_text"
              value={editedVerse.english_text}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              rows={5}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Gujarati Text
            </label>
            <textarea
              name="gujarati_text"
              value={editedVerse.gujarati_text}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              rows={5}
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">
              Hindi Text
            </label>
            <textarea
              name="hindi_text"
              value={editedVerse.hindi_text}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              rows={5}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Image URL
            </label>
            <input
              type="url"
              name="image_url"
              value={editedVerse.image_url}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors flex items-center"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    );
  }

  const verseText = currentLanguage === 'english'
    ? verse.english_text
    : currentLanguage === 'gujarati'
      ? verse.gujarati_text
      : verse.hindi_text;

  return (
    <div className="bg-white dark:bg-orange-900 rounded-lg shadow-lg overflow-hidden border border-orange-200 dark:border-orange-800">
      {verse.image_url && (
        <div className="w-full h-full sm:h-64 md:h-80 bg-orange-100 overflow-hidden">
          <img
            src={verse.image_url}
            alt={`Illustration for verse ${verse.id}`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl font-bold text-orange-800 dark:text-orange-200">Verse {verse.id}</h2>
            {verse.is_mukhpath && (
              <div className="flex items-center bg-orange-100 dark:bg-orange-800 text-orange-600 dark:text-orange-300 px-3 py-1 rounded-full text-sm font-medium" title="This verse is part of Mukhpath">
                <FileText className="h-4 w-4 mr-1" />
                Mukhpath
              </div>
            )}
          </div>

          <div className="flex space-x-2">
            <button
              onClick={toggleAudio}
              className={`p-2 ${isPlaying ? 'bg-orange-700' : 'bg-orange-600'} text-white rounded-md hover:bg-orange-700 transition-colors`}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div className="prose max-w-none mb-6">
          <p className="text-lg leading-relaxed font-serif dark:text-white">
            {verseText}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerseDetail;