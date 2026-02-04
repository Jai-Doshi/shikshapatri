import React, { useState } from 'react';
import { Database } from '../types/supabase';
import { useAppStore } from '../lib/store';
import { Save, X } from 'lucide-react';

type Section = Database['public']['Tables']['sections']['Row'];

interface AddVerseFormProps {
  sections: Section[];
  onCancel: () => void;
}

const AddVerseForm: React.FC<AddVerseFormProps> = ({ sections, onCancel }) => {
  const { addVerse } = useAppStore();
  const [formData, setFormData] = useState({
    id: '',
    english_text: '',
    gujarati_text: '',
    image_url: '',
    section_id: sections.length > 0 ? sections[0].id : 1
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // If gujarati text is not provided, we would use translation API here
      // For now, we'll just use the same text
      const gujaratiText = formData.gujarati_text || formData.english_text;
      
      await addVerse({
        id: parseInt(formData.id),
        english_text: formData.english_text,
        gujarati_text: gujaratiText,
        image_url: formData.image_url,
        section_id: parseInt(formData.section_id.toString()),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
      
      onCancel(); // Close form after successful submission
    } catch (error) {
      console.error('Error adding verse:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="">
      {/* <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-orange-800">Add New Verse</h2>
        <button 
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700"
        >
          <X className="h-6 w-6" />
        </button>
      </div> */}
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Verse Number
            </label>
            <input
              type="number"
              name="id"
              value={formData.id}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              min="1"
              max="212"
              required
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Section
            </label>
            <select
              name="section_id"
              value={formData.section_id}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              required
            >
              {sections.map(section => (
                <option key={section.id} value={section.id}>
                  {section.name} (Verses {section.start_verse}-{section.end_verse})
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            English Text
          </label>
          <textarea
            name="english_text"
            value={formData.english_text}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            rows={2}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Hindi Text
          </label>
          <textarea
            name="hindi_text"
            value={formData.hindi_text}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            rows={2}
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Gujarati Text
          </label>
          <textarea
            name="gujarati_text"
            value={formData.gujarati_text}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            rows={2}
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            Image URL
          </label>
          <input
            type="url"
            name="image_url"
            value={formData.image_url}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="https://example.com/image.jpg"
          />
        </div>
        
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors flex items-center"
            disabled={isSubmitting}
          >
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Saving...' : 'Save Verse'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddVerseForm;