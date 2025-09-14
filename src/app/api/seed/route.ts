import { NextRequest, NextResponse } from 'next/server';
import { seedInitialData } from '@/lib/courseService';

export async function POST(request: NextRequest) {
  try {
    await seedInitialData();
    return NextResponse.json({ 
      success: true, 
      message: 'Initial data seeded successfully' 
    });
  } catch (error) {
    console.error('Error seeding data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to seed data' 
      },
      { status: 500 }
    );
  }
}
