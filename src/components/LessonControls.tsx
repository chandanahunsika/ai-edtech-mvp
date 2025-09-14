"use client";

import { useState } from 'react';

export default function LessonControls({ 
  isPlaying, 
  onPlay, 
  onPause, 
  onStop, 
  playbackSpeed, 
  onSpeedChange 
}) {
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  const speedOptions = [
    { value: 0.5, label: '0.5x' },
    { value: 0.75, label: '0.75x' },
    { value: 1, label: '1x' },
    { value: 1.25, label: '1.25x' },
    { value: 1.5, label: '1.5x' },
    { value: 2, label: '2x' }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white mb-4">Controls</h3>
      
      {/* Main Control Buttons */}
      <div className="flex items-center justify-center space-x-4">
        <button
          onClick={onStop}
          className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-full transition-colors"
          title="Stop"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1zM12 7a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>

        {isPlaying ? (
          <button
            onClick={onPause}
            className="p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
            title="Pause"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        ) : (
          <button
            onClick={onPlay}
            className="p-4 bg-green-600 hover:bg-green-700 text-white rounded-full transition-colors"
            title="Play"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>

      {/* Speed Control */}
      <div className="relative">
        <button
          onClick={() => setShowSpeedMenu(!showSpeedMenu)}
          className="w-full p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors flex items-center justify-between"
        >
          <span>Speed: {playbackSpeed}x</span>
          <svg 
            className={`w-4 h-4 transition-transform ${showSpeedMenu ? 'rotate-180' : ''}`} 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>

        {showSpeedMenu && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-gray-700 rounded-lg shadow-lg z-10">
            {speedOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onSpeedChange(option.value);
                  setShowSpeedMenu(false);
                }}
                className={`w-full px-4 py-2 text-left hover:bg-gray-600 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                  playbackSpeed === option.value ? 'bg-blue-600 text-white' : 'text-gray-300'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Additional Controls */}
      <div className="grid grid-cols-2 gap-2">
        <button
          className="p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm"
          title="Previous Section"
        >
          ⏮️ Previous
        </button>
        <button
          className="p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors text-sm"
          title="Next Section"
        >
          Next ⏭️
        </button>
      </div>

      {/* Volume Control */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">Volume</label>
        <input
          type="range"
          min="0"
          max="100"
          defaultValue="80"
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: 'linear-gradient(to right, #3B82F6 0%, #3B82F6 80%, #374151 80%, #374151 100%)'
          }}
        />
        <div className="flex justify-between text-xs text-gray-400">
          <span>0%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
}
