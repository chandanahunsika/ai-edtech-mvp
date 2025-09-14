"use client";

import { useState, useEffect } from 'react';
import { saveCourseProgress, getUserProgress, initializeAuth } from '@/lib/firebase';

export default function ProgressTracker({ 
  topic, 
  currentTime, 
  totalDuration, 
  currentSection 
}) {
  const [userId, setUserId] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Initialize Firebase auth
    const initAuth = async () => {
      const uid = await initializeAuth();
      setUserId(uid);
    };
    initAuth();
  }, []);

  useEffect(() => {
    if (totalDuration > 0) {
      const newProgress = Math.round((currentTime / totalDuration) * 100);
      setProgress(newProgress);
      
      // Auto-save progress every 30 seconds
      if (userId && newProgress > 0 && newProgress % 10 === 0) {
        saveProgress(newProgress);
      }
    }
  }, [currentTime, totalDuration, userId]);

  const saveProgress = async (progressValue) => {
    if (!userId || !topic) return;
    
    setIsSaving(true);
    try {
      const completedSections = [];
      if (currentSection) {
        completedSections.push(currentSection.id);
      }
      
      await saveCourseProgress(userId, topic, progressValue, completedSections);
    } catch (error) {
      console.error('Error saving progress:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleManualSave = () => {
    saveProgress(progress);
  };

  if (!userId) {
    return (
      <div className="text-xs text-gray-400">
        Initializing progress tracking...
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-300">Progress</span>
        <span className="text-gray-400">{progress}%</span>
      </div>
      
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div 
          className="bg-green-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>
          {currentSection ? `Section ${currentSection.id}` : 'Starting...'}
        </span>
        {isSaving && (
          <span className="text-green-400">Saving...</span>
        )}
      </div>
      
      <button
        onClick={handleManualSave}
        disabled={isSaving}
        className="w-full text-xs bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white py-1 px-2 rounded transition-colors"
      >
        {isSaving ? 'Saving...' : 'Save Progress'}
      </button>
    </div>
  );
}
