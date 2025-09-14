import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  addDoc,
  updateDoc,
  arrayUnion,
  arrayRemove
} from 'firebase/firestore';
import { db } from './firebase';
import { Course, Module, Lesson, Mentor, SearchResult, User, CourseProgress } from './types';

// Course Collection
const COURSES_COLLECTION = 'courses';
const MENTORS_COLLECTION = 'mentors';
const USERS_COLLECTION = 'users';

// Search courses
export async function searchCourses(query: string, limitCount: number = 10): Promise<SearchResult> {
  try {
    const coursesRef = collection(db, COURSES_COLLECTION);
    const q = query(
      coursesRef,
      where('title', '>=', query),
      where('title', '<=', query + '\uf8ff'),
      limit(limitCount)
    );
    
    const snapshot = await getDocs(q);
    const courses: Course[] = [];
    
    snapshot.forEach((doc) => {
      courses.push({ id: doc.id, ...doc.data() } as Course);
    });

    // Also search by tags
    const tagsQuery = query(
      coursesRef,
      where('tags', 'array-contains', query.toLowerCase()),
      limit(limitCount)
    );
    
    const tagsSnapshot = await getDocs(tagsQuery);
    tagsSnapshot.forEach((doc) => {
      const course = { id: doc.id, ...doc.data() } as Course;
      if (!courses.find(c => c.id === course.id)) {
        courses.push(course);
      }
    });

    return {
      courses,
      mentors: [], // Will implement mentor search later
      total: courses.length,
      query
    };
  } catch (error) {
    console.error('Error searching courses:', error);
    return { courses: [], mentors: [], total: 0, query };
  }
}

// Get all courses
export async function getAllCourses(): Promise<Course[]> {
  try {
    const coursesRef = collection(db, COURSES_COLLECTION);
    const q = query(coursesRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    const courses: Course[] = [];
    snapshot.forEach((doc) => {
      courses.push({ id: doc.id, ...doc.data() } as Course);
    });
    
    return courses;
  } catch (error) {
    console.error('Error getting courses:', error);
    return [];
  }
}

// Get course by ID
export async function getCourseById(courseId: string): Promise<Course | null> {
  try {
    const courseRef = doc(db, COURSES_COLLECTION, courseId);
    const courseSnap = await getDoc(courseRef);
    
    if (courseSnap.exists()) {
      return { id: courseSnap.id, ...courseSnap.data() } as Course;
    }
    return null;
  } catch (error) {
    console.error('Error getting course:', error);
    return null;
  }
}

// Get courses by category
export async function getCoursesByCategory(category: string): Promise<Course[]> {
  try {
    const coursesRef = collection(db, COURSES_COLLECTION);
    const q = query(
      coursesRef,
      where('category', '==', category),
      orderBy('createdAt', 'desc')
    );
    
    const snapshot = await getDocs(q);
    const courses: Course[] = [];
    
    snapshot.forEach((doc) => {
      courses.push({ id: doc.id, ...doc.data() } as Course);
    });
    
    return courses;
  } catch (error) {
    console.error('Error getting courses by category:', error);
    return [];
  }
}

// Get mentors
export async function getAllMentors(): Promise<Mentor[]> {
  try {
    const mentorsRef = collection(db, MENTORS_COLLECTION);
    const snapshot = await getDocs(mentorsRef);
    
    const mentors: Mentor[] = [];
    snapshot.forEach((doc) => {
      mentors.push({ id: doc.id, ...doc.data() } as Mentor);
    });
    
    return mentors;
  } catch (error) {
    console.error('Error getting mentors:', error);
    return [];
  }
}

// Get mentor by ID
export async function getMentorById(mentorId: string): Promise<Mentor | null> {
  try {
    const mentorRef = doc(db, MENTORS_COLLECTION, mentorId);
    const mentorSnap = await getDoc(mentorRef);
    
    if (mentorSnap.exists()) {
      return { id: mentorSnap.id, ...mentorSnap.data() } as Mentor;
    }
    return null;
  } catch (error) {
    console.error('Error getting mentor:', error);
    return null;
  }
}

// Update user progress
export async function updateUserProgress(
  userId: string, 
  courseId: string, 
  moduleId: string, 
  lessonId: string
): Promise<boolean> {
  try {
    const userRef = doc(db, USERS_COLLECTION, userId);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      return false;
    }
    
    const userData = userSnap.data() as User;
    const currentProgress = userData.progress[courseId] || {
      courseId,
      completedModules: [],
      completedLessons: [],
      progressPercentage: 0,
      timeSpent: 0,
      lastAccessed: new Date()
    };
    
    // Update progress
    const updatedProgress = {
      ...currentProgress,
      completedModules: currentProgress.completedModules.includes(moduleId) 
        ? currentProgress.completedModules 
        : [...currentProgress.completedModules, moduleId],
      completedLessons: currentProgress.completedLessons.includes(lessonId)
        ? currentProgress.completedLessons
        : [...currentProgress.completedLessons, lessonId],
      currentModule: moduleId,
      currentLesson: lessonId,
      lastAccessed: new Date()
    };
    
    await updateDoc(userRef, {
      [`progress.${courseId}`]: updatedProgress
    });
    
    return true;
  } catch (error) {
    console.error('Error updating user progress:', error);
    return false;
  }
}

// Get user progress
export async function getUserProgress(userId: string, courseId: string): Promise<CourseProgress | null> {
  try {
    const userRef = doc(db, USERS_COLLECTION, userId);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      return null;
    }
    
    const userData = userSnap.data() as User;
    return userData.progress[courseId] || null;
  } catch (error) {
    console.error('Error getting user progress:', error);
    return null;
  }
}

// Seed initial data (for development)
export async function seedInitialData() {
  try {
    // Check if data already exists
    const coursesSnapshot = await getDocs(collection(db, COURSES_COLLECTION));
    if (coursesSnapshot.size > 0) {
      console.log('Data already seeded');
      return;
    }

    // Sample courses data
    const sampleCourses: Omit<Course, 'id'>[] = [
      {
        title: "JavaScript Fundamentals",
        description: "Learn JavaScript from scratch with hands-on projects and real-world examples.",
        category: "Programming",
        difficulty: "beginner",
        duration: 20,
        thumbnail: "/thumbnails/javascript.jpg",
        instructor: {
          name: "Dr. Sarah Johnson",
          avatar: "/avatars/female.glb",
          bio: "Senior Software Engineer with 10+ years experience in web development"
        },
        modules: [
          {
            id: "js-basics",
            title: "JavaScript Basics",
            description: "Introduction to JavaScript syntax and fundamentals",
            order: 1,
            duration: 120,
            lessons: [
              {
                id: "js-intro",
                title: "What is JavaScript?",
                description: "Introduction to JavaScript programming language",
                content: "JavaScript is a high-level, interpreted programming language...",
                type: "video",
                duration: 15,
                order: 1,
                script: "Welcome to JavaScript! Today we'll explore the fundamentals of this powerful programming language...",
                notes: "Key concepts: variables, functions, objects"
              }
            ]
          }
        ],
        tags: ["javascript", "programming", "web", "frontend"],
        rating: 4.8,
        studentsCount: 1250,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: "Python for Data Science",
        description: "Master Python programming for data analysis, machine learning, and visualization.",
        category: "Data Science",
        difficulty: "intermediate",
        duration: 30,
        thumbnail: "/thumbnails/python.jpg",
        instructor: {
          name: "Prof. Michael Chen",
          avatar: "/avatars/male.glb",
          bio: "Data Scientist and AI researcher with expertise in machine learning"
        },
        modules: [
          {
            id: "python-basics",
            title: "Python Fundamentals",
            description: "Core Python concepts for data science",
            order: 1,
            duration: 180,
            lessons: [
              {
                id: "python-intro",
                title: "Python Introduction",
                description: "Getting started with Python for data science",
                content: "Python is a versatile programming language perfect for data science...",
                type: "video",
                duration: 20,
                order: 1,
                script: "Welcome to Python for Data Science! Let's dive into the world of data analysis...",
                notes: "Install Python, Jupyter Notebook, pandas, numpy"
              }
            ]
          }
        ],
        tags: ["python", "data-science", "machine-learning", "analytics"],
        rating: 4.9,
        studentsCount: 2100,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    // Add courses to Firestore
    for (const course of sampleCourses) {
      await addDoc(collection(db, COURSES_COLLECTION), course);
    }

    // Sample mentors data
    const sampleMentors: Omit<Mentor, 'id'>[] = [
      {
        name: "Dr. Sarah Johnson",
        avatar: "/avatars/female.glb",
        voice: {
          name: "Samantha",
          language: "en-US",
          gender: "female"
        },
        specialties: ["JavaScript", "React", "Node.js", "Web Development"],
        bio: "Expert in modern web development with focus on JavaScript ecosystem",
        courses: []
      },
      {
        name: "Prof. Michael Chen",
        avatar: "/avatars/male.glb",
        voice: {
          name: "David",
          language: "en-US",
          gender: "male"
        },
        specialties: ["Python", "Data Science", "Machine Learning", "AI"],
        bio: "Data science expert with extensive experience in Python and ML",
        courses: []
      }
    ];

    // Add mentors to Firestore
    for (const mentor of sampleMentors) {
      await addDoc(collection(db, MENTORS_COLLECTION), mentor);
    }

    console.log('Initial data seeded successfully');
  } catch (error) {
    console.error('Error seeding initial data:', error);
  }
}
