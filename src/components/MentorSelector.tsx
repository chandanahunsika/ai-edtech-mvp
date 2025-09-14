"use client";

import { useState, useEffect } from 'react';
import { getAllMentors, Mentor } from '@/lib/courseService';

interface MentorSelectorProps {
  course: any;
  onSelect: (mentor: Mentor) => void;
  onClose: () => void;
}

export default function MentorSelector({ course, onSelect, onClose }: MentorSelectorProps) {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  useEffect(() => {
    loadMentors();
  }, []);

  const loadMentors = async () => {
    try {
      const allMentors = await getAllMentors();
      setMentors(allMentors);
    } catch (error) {
      console.error('Error loading mentors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = () => {
    if (selectedMentor) {
      onSelect(selectedMentor);
    }
  };

  const playVoiceSample = (mentor: Mentor) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `Hello! I'm ${mentor.name}. I'll be your mentor for ${course.title}. Let's start learning together!`
      );
      
      const voices = window.speechSynthesis.getVoices();
      const mentorVoice = voices.find(v => 
        v.name.toLowerCase().includes(mentor.voice.name.toLowerCase()) ||
        (mentor.voice.gender === 'female' && v.name.toLowerCase().includes('female')) ||
        (mentor.voice.gender === 'male' && v.name.toLowerCase().includes('male'))
      ) || voices[0];
      
      utterance.voice = mentorVoice;
      utterance.rate = 0.9;
      utterance.volume = 0.7;
      
      window.speechSynthesis.speak(utterance);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-center text-gray-600">Loading mentors...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              Choose Your Mentor for {course.title}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>
          <p className="text-gray-600 mt-2">
            Select a mentor who matches your learning style and preferences.
          </p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mentors.map((mentor) => (
              <div
                key={mentor.id}
                className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                  selectedMentor?.id === mentor.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => setSelectedMentor(mentor)}
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">
                      {mentor.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {mentor.name}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {mentor.bio}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-center space-x-2">
                      <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                        {mentor.voice.name}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                        {mentor.voice.gender}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap justify-center gap-1">
                      {mentor.specialties.slice(0, 3).map((specialty) => (
                        <span
                          key={specialty}
                          className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playVoiceSample(mentor);
                    }}
                    className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                  >
                    🔊 Preview Voice
                  </button>
                </div>
              </div>
            ))}
          </div>

          {mentors.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👨‍🏫</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No mentors available</h3>
              <p className="text-gray-600">
                We're working on adding more mentors for this course.
              </p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSelect}
            disabled={!selectedMentor}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Select Mentor
          </button>
        </div>
      </div>
    </div>
  );
}
