"use client";

import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { useGLTF, useAnimations, Text } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import * as THREE from 'three';
import { Mentor, Lesson } from '@/lib/types';

// Enhanced 3D Professor Component
function Professor({ mentor, lesson, isPlaying, currentTime, playbackSpeed, onTimeUpdate, onLessonComplete }) {
  const groupRef = useRef();
  const mixerRef = useRef();
  const clockRef = useRef(new THREE.Clock());
  const [model, setModel] = useState(null);
  const [animations, setAnimations] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [gesturePhase, setGesturePhase] = useState(0);

  // Load the 3D model based on mentor
  useEffect(() => {
    const loadModel = async () => {
      try {
        let modelPath = mentor?.avatar || '/male.glb';
        
        const loader = new GLTFLoader();
        const gltf = await loader.loadAsync(modelPath);
        
        setModel(gltf.scene);
        setAnimations(gltf.animations);
        
        // Set up animation mixer
        if (gltf.animations.length > 0) {
          mixerRef.current = new THREE.AnimationMixer(gltf.scene);
        }
      } catch (error) {
        console.error('Error loading 3D model:', error);
        setModel(createFallbackModel());
      }
    };

    if (mentor) {
      loadModel();
    }
  }, [mentor]);

  // Create fallback model if GLB loading fails
  const createFallbackModel = () => {
    const group = new THREE.Group();
    
    // Enhanced humanoid figure
    const bodyGeometry = new THREE.CylinderGeometry(0.3, 0.4, 1.2, 8);
    const bodyMaterial = new THREE.MeshLambertMaterial({ 
      color: mentor?.voice?.gender === 'female' ? 0xFF69B4 : 0x4A90E2 
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.3;
    group.add(body);

    // Head
    const headGeometry = new THREE.SphereGeometry(0.25, 16, 16);
    const headMaterial = new THREE.MeshLambertMaterial({ color: 0xFFDBB5 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.1;
    group.add(head);

    // Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const eyeMaterial = new THREE.MeshLambertMaterial({ color: 0x000000 });
    
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.08, 1.15, 0.2);
    group.add(leftEye);
    
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.08, 1.15, 0.2);
    group.add(rightEye);

    // Mouth (for lip sync)
    const mouthGeometry = new THREE.SphereGeometry(0.03, 8, 8);
    const mouthMaterial = new THREE.MeshLambertMaterial({ color: 0x8B0000 });
    const mouth = new THREE.Mesh(mouthGeometry, mouthMaterial);
    mouth.position.set(0, 1.05, 0.2);
    mouth.name = 'mouth';
    group.add(mouth);

    // Arms for gestures
    const armGeometry = new THREE.CylinderGeometry(0.08, 0.1, 0.8, 8);
    const armMaterial = new THREE.MeshLambertMaterial({ 
      color: mentor?.voice?.gender === 'female' ? 0xFF69B4 : 0x4A90E2 
    });
    
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-0.5, 0.5, 0);
    leftArm.name = 'leftArm';
    group.add(leftArm);
    
    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(0.5, 0.5, 0);
    rightArm.name = 'rightArm';
    group.add(rightArm);

    return group;
  };

  // Animation loop
  useFrame(() => {
    if (mixerRef.current) {
      const delta = clockRef.current.getDelta() * playbackSpeed;
      mixerRef.current.update(delta);
    }

    // Update speaking animation and gestures
    if (isSpeaking && groupRef.current) {
      const time = currentTime * 0.1;
      
      // Mouth animation for lip sync
      const mouth = groupRef.current.getObjectByName('mouth');
      if (mouth) {
        mouth.scale.y = 1 + Math.sin(time * 10) * 0.3;
        mouth.scale.x = 1 + Math.sin(time * 8) * 0.2;
      }

      // Gesture animations
      const leftArm = groupRef.current.getObjectByName('leftArm');
      const rightArm = groupRef.current.getObjectByName('rightArm');
      
      if (leftArm && rightArm) {
        // Teaching gestures - pointing and explaining
        const gestureIntensity = Math.sin(time * 0.5) * 0.3;
        leftArm.rotation.z = Math.sin(time * 2) * gestureIntensity;
        rightArm.rotation.z = Math.sin(time * 2 + Math.PI) * gestureIntensity;
        
        // Slight body movement for engagement
        groupRef.current.rotation.y = Math.sin(time * 0.3) * 0.1;
      }
    }
  });

  // Handle speaking state and text updates
  useEffect(() => {
    if (isPlaying && lesson) {
      setIsSpeaking(true);
      setCurrentText(lesson.script);
    } else {
      setIsSpeaking(false);
      setCurrentText('');
    }
  }, [isPlaying, lesson]);

  // Play idle animation
  useEffect(() => {
    if (mixerRef.current && animations.length > 0) {
      // Find idle animation or use first available
      const idleAnimation = animations.find(anim => 
        anim.name.toLowerCase().includes('idle') || 
        anim.name.toLowerCase().includes('rest')
      ) || animations[0];
      
      if (idleAnimation) {
        const action = mixerRef.current.clipAction(idleAnimation);
        action.setLoop(THREE.LoopRepeat);
        action.play();
      }
    }
  }, [animations]);

  if (!model) {
    return (
      <group>
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshLambertMaterial color="gray" />
        </mesh>
        <Text
          position={[0, 2, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          Loading Professor...
        </Text>
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      <primitive object={model} scale={[1, 1, 1]} position={[0, -1, 0]} />
      
      {/* Speaking indicator */}
      {isSpeaking && (
        <Text
          position={[0, 2.5, 0]}
          fontSize={0.15}
          color="#4CAF50"
          anchorX="center"
          anchorY="middle"
        >
          🎤 Teaching...
        </Text>
      )}

      {/* Mentor name */}
      {mentor && (
        <Text
          position={[0, -1.8, 0]}
          fontSize={0.12}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {mentor.name}
        </Text>
      )}
    </group>
  );
}

// Main Enhanced Professor3D Component
export default function EnhancedProfessor3D({ 
  mentor, 
  lesson, 
  isPlaying, 
  currentTime, 
  playbackSpeed, 
  onTimeUpdate, 
  onLessonComplete 
}) {
  const [speechSynthesis, setSpeechSynthesis] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize speech synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSynthesis(window.speechSynthesis);
      setIsInitialized(true);
    }
  }, []);

  // Handle text-to-speech with mentor-specific voice
  useEffect(() => {
    if (!speechSynthesis || !isPlaying || !lesson || !mentor) return;

    const speak = () => {
      // Stop any ongoing speech
      speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(lesson.script);
      utterance.rate = playbackSpeed;
      
      // Use mentor-specific voice
      const voices = speechSynthesis.getVoices();
      const mentorVoice = voices.find(v => 
        v.name.toLowerCase().includes(mentor.voice.name.toLowerCase()) ||
        (mentor.voice.gender === 'female' && v.name.toLowerCase().includes('female')) ||
        (mentor.voice.gender === 'male' && v.name.toLowerCase().includes('male'))
      ) || voices.find(v => v.lang === mentor.voice.language) || voices[0];
      
      utterance.voice = mentorVoice;
      utterance.volume = 0.8;
      
      utterance.onstart = () => {
        console.log('Speech started with voice:', mentorVoice?.name);
      };
      
      utterance.onend = () => {
        console.log('Speech ended');
        if (onLessonComplete) {
          onLessonComplete();
        }
      };
      
      utterance.onerror = (event) => {
        console.error('Speech error:', event.error);
      };
      
      speechSynthesis.speak(utterance);
    };

    // Debounce speech to avoid rapid changes
    const timeoutId = setTimeout(speak, 100);
    return () => clearTimeout(timeoutId);
  }, [speechSynthesis, isPlaying, playbackSpeed, lesson, mentor, onLessonComplete]);

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p>Initializing 3D Professor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 1, 5], fov: 50 }}
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        <pointLight position={[0, 5, 5]} intensity={0.3} color="#4CAF50" />
        
        <Professor
          mentor={mentor}
          lesson={lesson}
          isPlaying={isPlaying}
          currentTime={currentTime}
          playbackSpeed={playbackSpeed}
          onTimeUpdate={onTimeUpdate}
          onLessonComplete={onLessonComplete}
        />
      </Canvas>
    </div>
  );
}
