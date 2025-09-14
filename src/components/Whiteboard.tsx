"use client";

import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Plane } from '@react-three/drei';
import * as THREE from 'three';
import { Lesson } from '@/lib/types';

// Whiteboard component
function Whiteboard3D({ lesson, isPlaying, currentTime }) {
  const whiteboardRef = useRef();
  const [currentContent, setCurrentContent] = useState('');
  const [isWriting, setIsWriting] = useState(false);

  // Whiteboard content based on lesson and time
  useEffect(() => {
    if (!lesson) return;

    const progress = currentTime / (lesson.duration * 60);
    let content = '';

    if (progress < 0.1) {
      content = `Welcome to ${lesson.title}!\n\nToday we'll learn:\n• Key concepts\n• Practical examples\n• Best practices`;
    } else if (progress < 0.3) {
      content = `Key Concepts:\n\n• ${lesson.title.split(' ')[0]}\n• Important principles\n• Core fundamentals\n\nLet's dive deeper...`;
    } else if (progress < 0.6) {
      content = `Examples:\n\n1. Basic example\n2. Advanced case\n3. Real-world application\n\nQuestions?`;
    } else if (progress < 0.8) {
      content = `Summary:\n\n✓ Concept 1\n✓ Concept 2\n✓ Concept 3\n\nNext steps...`;
    } else {
      content = `Great job!\n\nYou've learned:\n• ${lesson.title}\n• Key principles\n• Practical skills\n\nKeep practicing!`;
    }

    setCurrentContent(content);
    setIsWriting(progress > 0 && progress < 0.9);
  }, [lesson, currentTime]);

  // Writing animation
  useFrame((state) => {
    if (whiteboardRef.current && isWriting) {
      // Subtle animation to show writing
      whiteboardRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
  });

  return (
    <group ref={whiteboardRef}>
      {/* Whiteboard frame */}
      <Plane args={[3, 2]} position={[0, 0, 0.01]}>
        <meshBasicMaterial color="#f8f9fa" />
      </Plane>
      
      {/* Whiteboard border */}
      <Plane args={[3.1, 2.1]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#2c3e50" />
      </Plane>
      
      {/* Content text */}
      <Text
        position={[0, 0, 0.02]}
        fontSize={0.15}
        color="#2c3e50"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.8}
        textAlign="center"
        font="/fonts/roboto.woff"
      >
        {currentContent}
      </Text>
      
      {/* Writing indicator */}
      {isWriting && (
        <Text
          position={[1.2, -0.8, 0.02]}
          fontSize={0.1}
          color="#e74c3c"
          anchorX="center"
          anchorY="middle"
        >
          ✍️ Writing...
        </Text>
      )}
    </group>
  );
}

// Main Whiteboard Component
export default function Whiteboard({ lesson, isPlaying, currentTime }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Show/hide whiteboard based on lesson type
    if (lesson) {
      setIsVisible(lesson.type === 'video' || lesson.type === 'interactive');
    }
  }, [lesson]);

  if (!isVisible || !lesson) {
    return null;
  }

  return (
    <div className="w-full h-full bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <div className="p-2">
        <div className="bg-white rounded h-full">
          <Canvas
            camera={{ position: [0, 0, 3], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
          >
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 5, 5]} intensity={0.5} />
            
            <Whiteboard3D
              lesson={lesson}
              isPlaying={isPlaying}
              currentTime={currentTime}
            />
          </Canvas>
        </div>
      </div>
      
      {/* Whiteboard controls */}
      <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center">
        <div className="flex space-x-2">
          <button className="bg-blue-600 text-white px-2 py-1 rounded text-xs hover:bg-blue-700">
            Clear
          </button>
          <button className="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700">
            Save
          </button>
        </div>
        <div className="text-xs text-gray-400">
          {isPlaying ? 'Live' : 'Paused'}
        </div>
      </div>
    </div>
  );
}
