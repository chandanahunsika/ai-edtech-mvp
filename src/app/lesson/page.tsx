"use client";

import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Professor3D from '@/components/Professor3D';
import LessonControls from '@/components/LessonControls';
import CaptionDisplay from '@/components/CaptionDisplay';
import ProgressTracker from '@/components/ProgressTracker';

export default function LessonPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [userPreferences, setUserPreferences] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load user preferences from localStorage
    const preferences = localStorage.getItem('aiProfessorPreferences');
    if (preferences) {
      setUserPreferences(JSON.parse(preferences));
    } else {
      // Redirect to home if no preferences
      router.push('/');
      return;
    }

    // Generate lesson content based on topic
    const topic = searchParams.get('topic');
    if (topic) {
      generateLessonContent(topic);
    }
  }, [searchParams, router]);

  const generateLessonContent = async (topic) => {
    setIsLoading(true);
    
    // Simulate lesson generation (in real app, this would call an API)
    const lessonContent = {
      topic: topic,
      title: `Introduction to ${topic}`,
      description: `Learn the fundamentals of ${topic} with our AI Professor`,
      sections: [
        {
          id: 1,
          title: `What is ${topic}?`,
          content: `${topic} is a fascinating subject that has applications in many areas. Let me explain the basic concepts and why it's important to learn.`,
          duration: 120, // seconds
          type: 'introduction'
        },
        {
          id: 2,
          title: `Key Concepts`,
          content: `Now let's dive into the key concepts of ${topic}. These are the building blocks you need to understand before moving forward.`,
          duration: 180,
          type: 'concepts'
        },
        {
          id: 3,
          title: `Practical Examples`,
          content: `Let's look at some practical examples of ${topic} in action. This will help you understand how to apply what you've learned.`,
          duration: 150,
          type: 'examples'
        },
        {
          id: 4,
          title: `Summary and Next Steps`,
          content: `Great job! You've learned the basics of ${topic}. Let me summarize what we've covered and suggest next steps for your learning journey.`,
          duration: 90,
          type: 'summary'
        }
      ],
      totalDuration: 540 // 9 minutes
    };

    setCurrentLesson(lessonContent);
    setDuration(lessonContent.totalDuration);
    setIsLoading(false);
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleStop = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
  };

  const handleTimeUpdate = (time) => {
    setCurrentTime(time);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-white mb-2">Preparing Your Lesson</h2>
          <p className="text-gray-400">Generating personalized content for your learning...</p>
        </div>
      </div>
    );
  }

  if (!userPreferences || !currentLesson) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">No Lesson Found</h2>
          <p className="text-gray-400 mb-6">Please go back and select a course topic.</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-blue-400 hover:text-blue-300">
                ← Back to Home
              </Link>
              <div className="h-6 w-px bg-gray-600"></div>
              <h1 className="text-xl font-bold text-white">{currentLesson.title}</h1>
            </div>
            <div className="text-sm text-gray-400">
              Duration: {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* 3D Professor Section */}
        <div className="flex-1 bg-gray-900 relative">
          <Professor3D
            avatar={userPreferences.avatar}
            voice={userPreferences.voice}
            isPlaying={isPlaying}
            currentTime={currentTime}
            playbackSpeed={playbackSpeed}
            onTimeUpdate={handleTimeUpdate}
            lessonContent={currentLesson}
          />
        </div>

        {/* Controls and Info Panel */}
        <div className="w-96 bg-gray-800 border-l border-gray-700 flex flex-col">
          {/* Lesson Info */}
          <div className="p-6 border-b border-gray-700">
            <h2 className="text-lg font-semibold text-white mb-2">{currentLesson.title}</h2>
            <p className="text-gray-400 text-sm mb-4">{currentLesson.description}</p>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>{Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}</span>
              <span>{Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="p-6 border-b border-gray-700">
            <LessonControls
              isPlaying={isPlaying}
              onPlay={handlePlay}
              onPause={handlePause}
              onStop={handleStop}
              playbackSpeed={playbackSpeed}
              onSpeedChange={handleSpeedChange}
            />
          </div>

          {/* Captions */}
          <div className="flex-1 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Live Captions</h3>
            <CaptionDisplay
              isPlaying={isPlaying}
              currentTime={currentTime}
              lessonContent={currentLesson}
            />
          </div>

          {/* Progress Tracking */}
          <div className="p-6 border-t border-gray-700">
            <ProgressTracker
              topic={currentLesson.topic}
              currentTime={currentTime}
              totalDuration={duration}
              currentSection={currentLesson.sections[Math.floor(currentTime / (duration / currentLesson.sections.length))]}
            />
          </div>

          {/* Lesson Sections */}
          <div className="p-6 border-t border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Lesson Sections</h3>
            <div className="space-y-2">
              {currentLesson.sections.map((section, index) => (
                <div
                  key={section.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    currentTime >= (index * (duration / currentLesson.sections.length)) &&
                    currentTime < ((index + 1) * (duration / currentLesson.sections.length))
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <div className="font-medium text-sm">{section.title}</div>
                  <div className="text-xs opacity-75">
                    {Math.floor(section.duration / 60)}:{(section.duration % 60).toString().padStart(2, '0')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
