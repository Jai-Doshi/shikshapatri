import React from 'react';
import { BookOpen, Heart, Users, BookText } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-orange-900 dark:text-orange-300 mb-4 font-serif">
          About Shikshapatri
        </h1>
        <div className="flex justify-center mb-6">
          <div className="w-24 h-1 bg-orange-500 rounded-full"></div>
        </div>
        <p className="text-xl text-orange-800 dark:text-orange-200">
          The divine teachings of Lord Swaminarayan
        </p>
      </div>
      
      <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md overflow-hidden border border-orange-200 dark:border-orange-800 mb-10">
        <div className="md:flex">
          <div className="md:w-1/2">
            <img 
              src="https://mtxoqzyrvlshgvfwrwiu.supabase.co/storage/v1/object/public/posters//Shikhapatri.png" 
              alt="Ancient Sanskrit text"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-1/2 p-8">
            <h2 className="text-2xl font-bold text-orange-800 dark:text-orange-200 mb-4">
              What is Shikshapatri?
            </h2>
            <p className="text-gray-700 dark:text-white mb-4">
              The Shikshapatri is a religious text consisting of 212 verses, written in Sanskrit by Lord Swaminarayan in 1826. It is one of the primary scriptures of the Swaminarayan Sampradaya.
            </p>
            <p className="text-gray-700 dark:text-white">
              The text provides a framework for moral, social, and spiritual integration of society. It outlines the basic tenets of dharma (righteousness) and provides guidance for daily conduct and spiritual practice.
            </p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md p-6 border border-orange-200 dark:border-orange-800">
          <div className="flex items-center mb-4">
            <BookOpen className="h-8 w-8 text-orange-600 dark:text-orange-400 mr-3" />
            <h2 className="text-xl font-bold text-orange-800 dark:text-orange-200">
              Historical Significance
            </h2>
          </div>
          <p className="text-gray-700 dark:text-white">
            Written during a time of social and religious reform in India, the Shikshapatri provided clear moral guidelines for followers of the Swaminarayan tradition. The original manuscript is preserved at the British Library in London.
          </p>
        </div>
        
        <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md p-6 border border-orange-200 dark:border-orange-800">
          <div className="flex items-center mb-4">
            <Heart className="h-8 w-8 text-orange-600 dark:text-orange-400 mr-3" />
            <h2 className="text-xl font-bold text-orange-800 dark:text-orange-200">
              Spiritual Guidance
            </h2>
          </div>
          <p className="text-gray-700 dark:text-white">
            The Shikshapatri emphasizes devotion to God, moral conduct, and respect for all living beings. It provides practical guidance for spiritual aspirants and householders alike, promoting a balanced approach to spiritual life.
          </p>
        </div>
      </div>
      
      <div className="bg-orange-50 dark:bg-orange-900 rounded-lg p-8 border border-orange-200 dark:border-orange-800 mb-10">
        <h2 className="text-2xl font-bold text-orange-800 dark:text-orange-200 mb-6 text-center">
          Key Teachings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex">
            <div className="bg-orange-100 dark:bg-orange-300 rounded-full p-3 mr-4 h-min">
              <Users className="h-6 w-6 text-orange-700 dark:text-orange-800" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-orange-800 dark:text-orange-200 mb-2">
                Social Harmony
              </h3>
              <p className="text-gray-700 dark:text-white">
                The text promotes respect for all religions, non-violence, and ethical conduct in social interactions.
              </p>
            </div>
          </div>
          
          <div className="flex">
            <div className="bg-orange-100 dark:bg-orange-300 rounded-full p-3 mr-4 h-min">
              <BookText className="h-6 w-6 text-orange-700 dark:text-orange-800" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-orange-800 dark:text-orange-200 mb-2">
                Personal Discipline
              </h3>
              <p className="text-gray-700 dark:text-white">
                Guidelines for daily routines, dietary practices, and personal conduct that promote spiritual growth.
              </p>
            </div>
          </div>
          
          <div className="flex">
            <div className="bg-orange-100 dark:bg-orange-300 rounded-full p-3 mr-4 h-min">
              <Heart className="h-6 w-6 text-orange-700 dark:text-orange-800" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-orange-800 dark:text-orange-200 mb-2">
                Devotion to God
              </h3>
              <p className="text-gray-700 dark:text-white">
                Emphasis on sincere devotion, regular worship, and maintaining faith in divine providence.
              </p>
            </div>
          </div>
          
          <div className="flex">
            <div className="bg-orange-100 dark:bg-orange-300 rounded-full p-3 mr-4 h-min">
              <BookOpen className="h-6 w-6 text-orange-700 dark:text-orange-800" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-orange-800 dark:text-orange-200 mb-2">
                Scriptural Authority
              </h3>
              <p className="text-gray-700 dark:text-white">
                Recognition of the authority of ancient Hindu scriptures and the importance of studying them.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white dark:bg-orange-900 rounded-lg shadow-md p-8 border border-orange-200 dark:border-orange-800 text-center">
        <h2 className="text-2xl font-bold text-orange-800 dark:text-orange-200 mb-4">
          About This App
        </h2>
        <p className="text-gray-700 dark:text-white mb-6">
          This application is designed to make the teachings of Shikshapatri accessible to everyone. You can read, listen to, and study all 212 verses in both English and Gujarati languages.
        </p>
        <p className="text-gray-700 dark:text-white">
          The app tracks your reading progress, allowing you to continue from where you left off. We hope this helps you incorporate these timeless teachings into your daily life.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;