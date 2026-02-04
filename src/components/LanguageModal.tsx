import React from 'react';
import { useAppStore } from '../lib/store';
import { X, Languages } from 'lucide-react';

type Language = 'english' | 'gujarati' | 'hindi';

interface LanguageOption {
  value: Language;
  label: string;
  flag: string;
}

const languages: LanguageOption[] = [
  { value: 'english', label: 'English', flag: '🇬🇧' },
  { value: 'gujarati', label: 'ગુજરાતી', flag: '🇮🇳' },
  { value: 'hindi', label: 'हिंदी', flag: '🇮🇳' }
];

const LanguageModal: React.FC = () => {
  const { isLanguageModalOpen, toggleLanguageModal, currentLanguage, setCurrentLanguage } = useAppStore();

  if (!isLanguageModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-orange-950 rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex justify-between items-center p-4 border-b border-orange-200 dark:border-orange-800">
          <div className="flex items-center">
            <Languages className="h-6 w-6 text-orange-600 dark:text-orange-400 mr-2" />
            <h2 className="text-xl font-bold text-orange-900 dark:text-orange-100">
              Select Language
            </h2>
          </div>
          <button
            onClick={toggleLanguageModal}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-4">
          <div className="space-y-2">
            {languages.map((lang) => (
              <button
                key={lang.value}
                onClick={() => {
                  setCurrentLanguage(lang.value);
                  toggleLanguageModal();
                }}
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                  currentLanguage === lang.value
                    ? 'bg-orange-100 dark:bg-orange-800 text-orange-900 dark:text-orange-100'
                    : 'hover:bg-orange-50 dark:hover:bg-orange-900 text-gray-700 dark:text-gray-300'
                }`}
              >
                <span className="text-2xl mr-3">{lang.flag}</span>
                <span className="text-lg font-medium">{lang.label}</span>
                {currentLanguage === lang.value && (
                  <span className="ml-auto text-sm text-orange-600 dark:text-orange-400">
                    Selected
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageModal;