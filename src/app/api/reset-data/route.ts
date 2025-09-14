import { NextRequest, NextResponse } from 'next/server';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { generateRealCourseContent } from '@/lib/contentGenerator';
import { addDoc } from 'firebase/firestore';

export async function POST(request: NextRequest) {
  try {
    // Clear existing courses
    const coursesSnapshot = await getDocs(collection(db, 'courses'));
    for (const courseDoc of coursesSnapshot.docs) {
      await deleteDoc(doc(db, 'courses', courseDoc.id));
    }

    // Clear existing mentors
    const mentorsSnapshot = await getDocs(collection(db, 'mentors'));
    for (const mentorDoc of mentorsSnapshot.docs) {
      await deleteDoc(doc(db, 'mentors', mentorDoc.id));
    }

    // Generate and add new real course content
    const { courses: sampleCourses, mentors: sampleMentors } = generateRealCourseContent();

    // Add courses to Firestore
    for (const course of sampleCourses) {
      await addDoc(collection(db, 'courses'), {
        ...course,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }

    // Add mentors to Firestore
    for (const mentor of sampleMentors) {
      await addDoc(collection(db, 'mentors'), {
        ...mentor,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Database reset and reseeded successfully',
      courses: sampleCourses.length,
      mentors: sampleMentors.length
    });
  } catch (error) {
    console.error('Error resetting data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to reset data',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
