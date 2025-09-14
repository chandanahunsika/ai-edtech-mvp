// src/lib/openai.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Only for client-side usage
});

export interface SummaryRequest {
  content: string;
  type: 'lesson' | 'video' | 'quiz';
  language?: string;
}

export interface SummaryResponse {
  summary: string;
  keyPoints: string[];
  questions?: string[];
}

export async function generateSummary(request: SummaryRequest): Promise<SummaryResponse> {
  try {
    const prompt = getPromptForType(request.type, request.language);
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: prompt
        },
        {
          role: "user",
          content: request.content
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || "";
    return parseAIResponse(response);
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to generate AI summary');
  }
}

function getPromptForType(type: SummaryRequest['type'], language = 'English'): string {
  const basePrompt = `You are an AI teaching assistant. Generate a comprehensive summary in ${language} for the following content.`;
  
  switch (type) {
    case 'lesson':
      return `${basePrompt} 
      Format your response as:
      SUMMARY: [2-3 sentence overview]
      KEY_POINTS: [3-5 bullet points]
      QUESTIONS: [2-3 discussion questions]`;
    
    case 'video':
      return `${basePrompt} 
      This is video content. Focus on visual elements and key concepts.
      Format your response as:
      SUMMARY: [2-3 sentence overview]
      KEY_POINTS: [3-5 bullet points]
      QUESTIONS: [2-3 comprehension questions]`;
    
    case 'quiz':
      return `${basePrompt} 
      Generate quiz questions based on this content.
      Format your response as:
      SUMMARY: [Brief content summary]
      KEY_POINTS: [3-5 key concepts]
      QUESTIONS: [5 multiple choice questions with 4 options each, mark correct answer with *]`;
    
    default:
      return basePrompt;
  }
}

function parseAIResponse(response: string): SummaryResponse {
  const lines = response.split('\n').filter(line => line.trim());
  
  let summary = '';
  let keyPoints: string[] = [];
  let questions: string[] = [];
  
  let currentSection = '';
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.startsWith('SUMMARY:')) {
      currentSection = 'summary';
      summary = trimmed.replace('SUMMARY:', '').trim();
    } else if (trimmed.startsWith('KEY_POINTS:')) {
      currentSection = 'keyPoints';
    } else if (trimmed.startsWith('QUESTIONS:')) {
      currentSection = 'questions';
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      const point = trimmed.replace(/^[-•]\s*/, '').trim();
      if (currentSection === 'keyPoints') {
        keyPoints.push(point);
      } else if (currentSection === 'questions') {
        questions.push(point);
      }
    } else if (trimmed && currentSection === 'summary') {
      summary += ' ' + trimmed;
    } else if (trimmed && currentSection === 'keyPoints') {
      keyPoints.push(trimmed);
    } else if (trimmed && currentSection === 'questions') {
      questions.push(trimmed);
    }
  }
  
  return {
    summary: summary || 'No summary generated',
    keyPoints: keyPoints.length > 0 ? keyPoints : ['No key points generated'],
    questions: questions.length > 0 ? questions : undefined
  };
}

export async function generateQuiz(content: string, difficulty: 'easy' | 'medium' | 'hard' = 'medium'): Promise<{
  questions: Array<{
    question: string;
    options: string[];
    correct: number;
    explanation: string;
  }>;
}> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: `Generate 5 ${difficulty} level quiz questions based on the content. Each question should have 4 multiple choice options. Format as JSON with this structure:
          {
            "questions": [
              {
                "question": "Question text",
                "options": ["Option A", "Option B", "Option C", "Option D"],
                "correct": 0,
                "explanation": "Why this answer is correct"
              }
            ]
          }`
        },
        {
          role: "user",
          content: content
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || "{}";
    return JSON.parse(response);
  } catch (error) {
    console.error('OpenAI Quiz Generation Error:', error);
    throw new Error('Failed to generate quiz');
  }
}
