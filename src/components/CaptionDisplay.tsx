"use client";

import { useState, useEffect } from 'react';

export default function CaptionDisplay({ isPlaying, currentTime, lessonContent }) {
  const [currentCaption, setCurrentCaption] = useState('');
  const [highlightedWord, setHighlightedWord] = useState('');
  const [currentSection, setCurrentSection] = useState(null);

  useEffect(() => {
    if (!lessonContent || !isPlaying) {
      setCurrentCaption('');
      setHighlightedWord('');
      setCurrentSection(null);
      return;
    }

    // Calculate current section based on time
    const sectionDuration = lessonContent.totalDuration / lessonContent.sections.length;
    const currentSectionIndex = Math.floor(currentTime / sectionDuration);
    const currentSectionData = lessonContent.sections[currentSectionIndex];

    if (currentSectionData) {
      setCurrentSection(currentSectionData);
      setCurrentCaption(currentSectionData.content);
      
      // Simple word highlighting simulation
      const words = currentSectionData.content.split(' ');
      const timePerWord = (sectionDuration * 1000) / words.length; // Convert to milliseconds
      const currentWordIndex = Math.floor((currentTime % sectionDuration) * 1000 / timePerWord);
      
      if (currentWordIndex < words.length) {
        setHighlightedWord(words[currentWordIndex]);
      }
    }
  }, [isPlaying, currentTime, lessonContent]);

  if (!isPlaying || !currentCaption) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center text-gray-400">
          <div className="text-4xl mb-4">🎤</div>
          <p>Captions will appear here when the lesson starts</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Current Section Title */}
      {currentSection && (
        <div className="mb-4 p-3 bg-blue-600 rounded-lg">
          <h4 className="font-semibold text-white text-sm">{currentSection.title}</h4>
          <div className="text-xs text-blue-100 mt-1">
            {currentSection.type.charAt(0).toUpperCase() + currentSection.type.slice(1)} Section
          </div>
        </div>
      )}

      {/* Caption Text */}
      <div className="flex-1 bg-gray-700 rounded-lg p-4 overflow-y-auto">
        <div className="text-gray-200 leading-relaxed">
          {currentCaption.split(' ').map((word, index) => (
            <span
              key={index}
              className={`transition-colors duration-200 ${
                word === highlightedWord
                  ? 'bg-yellow-400 text-gray-900 px-1 rounded'
                  : 'text-gray-200'
              }`}
            >
              {word}{' '}
            </span>
          ))}
        </div>
      </div>

      {/* Speaking Indicator */}
      <div className="mt-4 flex items-center justify-center">
        <div className="flex items-center space-x-2 text-green-400">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
          <span className="text-sm font-medium">AI Professor is speaking</span>
        </div>
      </div>

      {/* Caption Controls */}
      <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
        <div className="flex items-center space-x-4">
          <button className="hover:text-white transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
          <button className="hover:text-white transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        <div className="text-xs">
          Auto-generated captions
        </div>
      </div>
    </div>
  );
}
