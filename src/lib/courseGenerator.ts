// src/lib/courseGenerator.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  order: number;
  duration: number; // in minutes
  skills: string[];
  practicalProject?: {
    title: string;
    description: string;
    requirements: string[];
    expectedOutcome: string;
  };
  videoScript: string;
  quizQuestions: Array<{
    question: string;
    options: string[];
    correct: number;
    explanation: string;
  }>;
}

export interface GeneratedCourse {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration: number; // total hours
  skills: string[];
  modules: CourseModule[];
  prerequisites: string[];
  learningOutcomes: string[];
}

export async function generateCourseFromTopic(topic: string, level: 'beginner' | 'intermediate' | 'advanced' = 'beginner'): Promise<GeneratedCourse> {
  try {
    const prompt = `You are an expert curriculum designer. Generate a comprehensive course structure for the topic "${topic}" at ${level} level.

    Requirements:
    1. Create 6-8 modules that build upon each other
    2. Each module should have practical projects
    3. Include specific skills that will be learned
    4. Generate video scripts for each module
    5. Create quiz questions for assessment
    6. Focus on hands-on, project-based learning

    Format as JSON with this exact structure:
    {
      "title": "Course Title",
      "description": "Detailed course description",
      "level": "${level}",
      "estimatedDuration": 0,
      "skills": ["skill1", "skill2", "skill3"],
      "prerequisites": ["prereq1", "prereq2"],
      "learningOutcomes": ["outcome1", "outcome2", "outcome3"],
      "modules": [
        {
          "id": "module1",
          "title": "Module Title",
          "description": "Module description",
          "order": 1,
          "duration": 30,
          "skills": ["skill1", "skill2"],
          "practicalProject": {
            "title": "Project Title",
            "description": "What students will build",
            "requirements": ["req1", "req2"],
            "expectedOutcome": "What they'll achieve"
          },
          "videoScript": "Detailed script for the 3D professor to deliver",
          "quizQuestions": [
            {
              "question": "Question text",
              "options": ["A", "B", "C", "D"],
              "correct": 0,
              "explanation": "Why this answer is correct"
            }
          ]
        }
      ]
    }`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert educational content creator specializing in project-based learning. Create comprehensive, practical courses that emphasize hands-on skill development."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 4000,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || "{}";
    const courseData = JSON.parse(response);
    
    // Calculate total duration
    courseData.estimatedDuration = Math.round(
      courseData.modules.reduce((total: number, module: CourseModule) => total + module.duration, 0) / 60
    );

    // Generate unique course ID
    courseData.id = `course_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    return courseData as GeneratedCourse;
  } catch (error) {
    console.error('Course generation error:', error);
    throw new Error('Failed to generate course. Please try again.');
  }
}

export async function generateModuleContent(moduleTitle: string, topic: string, level: string): Promise<{
  videoScript: string;
  practicalProject: any;
  quizQuestions: any[];
}> {
  try {
    const prompt = `Generate detailed content for the module "${moduleTitle}" in a ${level} level course about "${topic}".

    Create:
    1. A detailed video script for a 3D AI professor to deliver (5-10 minutes)
    2. A practical project that students can build
    3. 5 quiz questions to test understanding

    Format as JSON:
    {
      "videoScript": "Detailed script with explanations, examples, and step-by-step instructions",
      "practicalProject": {
        "title": "Project Name",
        "description": "What students will build",
        "requirements": ["requirement1", "requirement2"],
        "expectedOutcome": "What they'll achieve",
        "steps": ["step1", "step2", "step3"]
      },
      "quizQuestions": [
        {
          "question": "Question text",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correct": 0,
          "explanation": "Detailed explanation"
        }
      ]
    }`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert instructor creating engaging, practical educational content. Focus on hands-on learning and real-world applications."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 2000,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || "{}";
    return JSON.parse(response);
  } catch (error) {
    console.error('Module content generation error:', error);
    throw new Error('Failed to generate module content.');
  }
}
