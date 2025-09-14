// Firebase configuration and utilities
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';

// Firebase configuration
const firebaseConfig = {
  // You'll need to replace these with your actual Firebase config
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "demo-key",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "demo-project.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "demo-project",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "demo-project.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "demo-app-id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// User progress types
export interface UserProgress {
  userId: string;
  preferences: {
    avatar: string;
    voice: string;
    language: string;
  };
  courses: {
    [topic: string]: {
      startedAt: Date;
      lastAccessed: Date;
      progress: number; // 0-100
      completedSections: number[];
      totalSections: number;
    };
  };
  achievements: string[];
  totalLearningTime: number; // in minutes
}

// Save user preferences
export async function saveUserPreferences(userId: string, preferences: UserProgress['preferences']) {
  try {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, {
      preferences,
      lastUpdated: new Date()
    }, { merge: true });
    return true;
  } catch (error) {
    console.error('Error saving user preferences:', error);
    return false;
  }
}

// Save course progress
export async function saveCourseProgress(
  userId: string, 
  topic: string, 
  progress: number, 
  completedSections: number[]
) {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);
    const userData = userDoc.exists() ? userDoc.data() : {};
    
    const courseData = {
      startedAt: userData.courses?.[topic]?.startedAt || new Date(),
      lastAccessed: new Date(),
      progress,
      completedSections,
      totalSections: 4 // Default number of sections
    };

    await updateDoc(userRef, {
      [`courses.${topic}`]: courseData,
      lastUpdated: new Date()
    });
    
    return true;
  } catch (error) {
    console.error('Error saving course progress:', error);
    return false;
  }
}

// Get user progress
export async function getUserProgress(userId: string): Promise<UserProgress | null> {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      return userDoc.data() as UserProgress;
    }
    return null;
  } catch (error) {
    console.error('Error getting user progress:', error);
    return null;
  }
}

// Initialize anonymous authentication
export async function initializeAuth(): Promise<string | null> {
  try {
    const userCredential = await signInAnonymously(auth);
    return userCredential.user.uid;
  } catch (error) {
    console.error('Error initializing auth:', error);
    return null;
  }
}

// Listen to auth state changes
export function onAuthStateChange(callback: (user: any) => void) {
  return onAuthStateChanged(auth, callback);
}