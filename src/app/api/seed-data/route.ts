import { NextRequest, NextResponse } from 'next/server';
import { addDoc, collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { generateRealCourseContent } from '@/lib/contentGenerator';

export async function POST(request: NextRequest) {
  try {
    // Check if data already exists
    const coursesSnapshot = await getDocs(collection(db, 'courses'));
    if (coursesSnapshot.size > 0) {
      return NextResponse.json({ 
        success: true, 
        message: 'Data already exists',
        count: coursesSnapshot.size
      });
    }

    // Generate real course content
    const { courses: sampleCourses, mentors: sampleMentors } = generateRealCourseContent();

    // Add courses to Firestore
    for (const course of sampleCourses) {
      await addDoc(collection(db, 'courses'), course);
    }


    // Add mentors to Firestore
    for (const mentor of sampleMentors) {
      await addDoc(collection(db, 'mentors'), mentor);
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Sample data seeded successfully',
      courses: sampleCourses.length,
      mentors: sampleMentors.length
    });
  } catch (error) {
    console.error('Error seeding data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to seed data',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
