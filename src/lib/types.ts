// Database types for the EdTech platform

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  preferences: {
    language: string;
    voice: string;
  };
  enrolledCourses: string[];
  progress: {
    [courseId: string]: CourseProgress;
  };
  createdAt: Date;
  lastLoginAt: Date;
}

export interface CourseProgress {
  courseId: string;
  completedModules: string[];
  completedLessons: string[];
  currentModule?: string;
  currentLesson?: string;
  progressPercentage: number;
  timeSpent: number; // in minutes
  lastAccessed: Date;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string; // Changed from difficulty to level
  duration: string; // Changed to string to match our data
  thumbnail: string;
  instructor: string; // Changed to string to match our data
  modules: Module[];
  tags: string[];
  rating: number;
  studentsCount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  duration: string; // Changed to string
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  duration: string; // Changed to string
  videoUrl?: string;
  resources?: string[];
  exercises?: Exercise[];
}

export interface Exercise {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'link' | 'code' | 'image';
  url: string;
  description?: string;
}

export interface Mentor {
  id: string;
  name: string;
  specialization: string;
  avatar: string; // GLB file path
  voice: string;
  personality: string;
  experience: string;
  rating: number;
  studentsCount: number;
  bio: string;
}

export interface SearchResult {
  courses: Course[];
  mentors: Mentor[];
  total: number;
  query: string;
}
