"use client";

import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Text, Html } from '@react-three/drei';
import * as THREE from 'three';

// 3D Avatar Component
function Avatar({ isSpeaking, text }: { isSpeaking: boolean; text: string }) {
  const { scene } = useGLTF('/avatars/female.glb');
  const meshRef = useRef<THREE.Group>(null);
  const [currentText, setCurrentText] = useState('');

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle breathing animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.02;
      
      // Speaking animation
      if (isSpeaking) {
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 8) * 0.1;
        meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 12) * 0.02);
      }
    }
  });

  useEffect(() => {
    if (text && text !== currentText) {
      setCurrentText(text);
    }
  }, [text, currentText]);

  return (
    <group ref={meshRef}>
      <primitive object={scene} scale={[2, 2, 2]} position={[0, -1, 0]} />
      
      {/* Speech bubble */}
      {isSpeaking && currentText && (
        <Html position={[0, 2, 0]} center>
          <div className="bg-white rounded-lg shadow-lg p-4 max-w-xs">
            <div className="text-sm text-gray-800">
              {currentText}
            </div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
          </div>
        </Html>
      )}
    </group>
  );
}

// Whiteboard Component
function Whiteboard({ content }: { content: string }) {
  return (
    <group position={[0, 0, -3]}>
      <mesh>
        <planeGeometry args={[4, 3]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      
      {/* Whiteboard frame */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[4.1, 3.1]} />
        <meshBasicMaterial color="#8B4513" />
      </mesh>
      
      {/* Content on whiteboard */}
      <Html position={[0, 0, 0.02]} center>
        <div className="w-96 h-72 p-4 text-black text-sm font-mono">
          <pre className="whitespace-pre-wrap">{content}</pre>
        </div>
      </Html>
    </group>
  );
}

// Main 3D Scene
function Scene3D({ 
  isSpeaking, 
  speechText, 
  whiteboardContent 
}: { 
  isSpeaking: boolean; 
  speechText: string; 
  whiteboardContent: string;
}) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />
      
      <Avatar isSpeaking={isSpeaking} text={speechText} />
      <Whiteboard content={whiteboardContent} />
      
      <OrbitControls 
        enablePan={false} 
        enableZoom={true} 
        enableRotate={true}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI - Math.PI / 6}
      />
    </>
  );
}

// Main Interactive 3D Avatar Component
export default function Interactive3DAvatar({ 
  lessonContent, 
  onLessonComplete 
}: { 
  lessonContent: string; 
  onLessonComplete: () => void;
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [whiteboardContent, setWhiteboardContent] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [sentences, setSentences] = useState<string[]>([]);

  // Split content into sentences for better speech control
  useEffect(() => {
    const contentSentences = lessonContent
      .split(/[.!?]+/)
      .map(s => s.trim())
      .filter(s => s.length > 0);
    setSentences(contentSentences);
  }, [lessonContent]);

  // Text-to-Speech function
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      // Stop any current speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      // Set voice
      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = voices.find(voice => 
        voice.name.includes('Samantha') || 
        voice.name.includes('Female') ||
        voice.gender === 'female'
      );
      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }
      
      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPlaying(true);
      };
      
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPlaying(false);
      };
      
      window.speechSynthesis.speak(utterance);
    }
  };

  // Play current sentence
  const playCurrentSentence = () => {
    if (currentSentenceIndex < sentences.length) {
      const sentence = sentences[currentSentenceIndex];
      setCurrentText(sentence);
      setWhiteboardContent(lessonContent.substring(0, lessonContent.indexOf(sentence) + sentence.length));
      speakText(sentence);
    }
  };

  // Play all content
  const playAll = () => {
    setCurrentText(lessonContent);
    setWhiteboardContent(lessonContent);
    speakText(lessonContent);
  };

  // Stop speech
  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPlaying(false);
    }
  };

  // Next sentence
  const nextSentence = () => {
    if (currentSentenceIndex < sentences.length - 1) {
      setCurrentSentenceIndex(currentSentenceIndex + 1);
    } else {
      onLessonComplete();
    }
  };

  // Previous sentence
  const prevSentence = () => {
    if (currentSentenceIndex > 0) {
      setCurrentSentenceIndex(currentSentenceIndex - 1);
    }
  };

  return (
    <div className="w-full h-screen bg-gray-100">
      {/* 3D Canvas */}
      <div className="w-full h-3/4">
        <Canvas camera={{ position: [0, 1, 5], fov: 50 }}>
          <Scene3D 
            isSpeaking={isSpeaking} 
            speechText={currentText}
            whiteboardContent={whiteboardContent}
          />
        </Canvas>
      </div>

      {/* Controls */}
      <div className="h-1/4 bg-white border-t p-4">
        <div className="max-w-4xl mx-auto">
          {/* Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Sentence {currentSentenceIndex + 1} of {sentences.length}</span>
              <span>{Math.round(((currentSentenceIndex + 1) / sentences.length) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentSentenceIndex + 1) / sentences.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={prevSentence}
              disabled={currentSentenceIndex === 0}
              className="px-4 py-2 bg-gray-500 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600"
            >
              ← Previous
            </button>
            
            <button
              onClick={playCurrentSentence}
              disabled={isPlaying}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {isPlaying ? 'Speaking...' : 'Play Current'}
            </button>
            
            <button
              onClick={playAll}
              disabled={isPlaying}
              className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
            >
              Play All
            </button>
            
            <button
              onClick={stopSpeech}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Stop
            </button>
            
            <button
              onClick={nextSentence}
              disabled={currentSentenceIndex >= sentences.length - 1}
              className="px-4 py-2 bg-gray-500 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-600"
            >
              Next →
            </button>
          </div>

          {/* Current sentence display */}
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Current:</strong> {sentences[currentSentenceIndex] || 'No more content'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
