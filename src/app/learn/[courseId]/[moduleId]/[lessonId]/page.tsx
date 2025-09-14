"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import { getCourseById } from '@/lib/courseService';
import { Course, Module, Lesson } from '@/lib/types';
import Interactive3DAvatar from '@/components/Interactive3DAvatar';
import Link from 'next/link';

export default function LearningPage() {
  const params = useParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [currentModule, setCurrentModule] = useState<Module | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const courseId = params.courseId as string;
  const moduleId = params.moduleId as string;
  const lessonId = params.lessonId as string;

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth');
      return;
    }

    if (user) {
      loadCourseData();
    }
  }, [user, authLoading, courseId, moduleId, lessonId]);

  const loadCourseData = async () => {
    try {
      setLoading(true);
      const courseData = await getCourseById(courseId);
      
      if (!courseData) {
        setError('Course not found');
        return;
      }

      setCourse(courseData);
      
      // Find the current module
      const module = courseData.modules?.find(m => m.id === moduleId);
      if (!module) {
        setError('Module not found');
        return;
      }
      setCurrentModule(module);
      
      // Find the current lesson
      const lesson = module.lessons?.find(l => l.id === lessonId);
      if (!lesson) {
        setError('Lesson not found');
        return;
      }
      setCurrentLesson(lesson);
      
    } catch (err) {
      console.error('Error loading course data:', err);
      setError('Failed to load course data');
    } finally {
      setLoading(false);
    }
  };

  const handleLessonComplete = () => {
    // Mark lesson as completed and move to next lesson
    const currentModuleIndex = course?.modules?.findIndex(m => m.id === moduleId) || 0;
    const currentLessonIndex = currentModule?.lessons?.findIndex(l => l.id === lessonId) || 0;
    
    if (currentModule?.lessons && currentLessonIndex < currentModule.lessons.length - 1) {
      // Move to next lesson in same module
      const nextLesson = currentModule.lessons[currentLessonIndex + 1];
      router.push(`/learn/${courseId}/${moduleId}/${nextLesson.id}`);
    } else if (course?.modules && currentModuleIndex < course.modules.length - 1) {
      // Move to first lesson of next module
      const nextModule = course.modules[currentModuleIndex + 1];
      const nextLesson = nextModule.lessons?.[0];
      if (nextLesson) {
        router.push(`/learn/${courseId}/${nextModule.id}/${nextLesson.id}`);
      }
    } else {
      // Course completed
      alert('Congratulations! You have completed this course!');
      router.push('/courses');
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading lesson...</p>
        </div>
      </div>
    );
  }

  if (error || !course || !currentModule || !currentLesson) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😞</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Lesson Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'The requested lesson could not be found.'}</p>
          <Link 
            href="/courses" 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                href={`/courses/${courseId}`} 
                className="text-blue-600 hover:text-blue-500"
              >
                ← Back to Course
              </Link>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{course.title}</h1>
                <p className="text-sm text-gray-600">
                  {currentModule.title} • {currentLesson.title}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {user?.email}</span>
              <Link
                href="/auth"
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Logout
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* 3D Learning Environment */}
      <main className="h-screen">
        <Interactive3DAvatar 
          lessonContent={currentLesson.content || 'Welcome to this lesson! Let\'s start learning.'}
          onLessonComplete={handleLessonComplete}
        />
      </main>
    </div>
  );
}