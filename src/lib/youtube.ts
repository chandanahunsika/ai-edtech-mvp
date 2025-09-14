// src/lib/youtube.ts
import { youtube_v3, google } from '@googleapis/youtube';

const youtube = google.youtube({
  version: 'v3',
  auth: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY,
});

export interface LessonContent {
  id: string;
  title: string;
  description: string;
  duration: string;
  content: string; // The actual lesson content for AI professor to teach
  source: 'youtube' | 'geeksforgeeks' | 'w3schools' | 'mdn';
  sourceUrl: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  topics: string[];
}

export interface Mentor {
  id: string;
  name: string;
  channelTitle: string;
  channelId: string;
  description: string;
  thumbnail: string;
  subscriberCount: string;
  videoCount: string;
  tags: string[];
  lessons: LessonContent[];
  teachingStyle: string;
  expertise: string[];
}

export interface SearchResult {
  mentors: Mentor[];
}

export async function searchTopic(topic: string): Promise<SearchResult> {
  try {
    // Check if YouTube API key is available
    if (!process.env.NEXT_PUBLIC_YOUTUBE_API_KEY) {
      console.log('YouTube API key not found, using fallback data');
      return getFallbackMentors(topic);
    }

    // Search for videos on the topic to get content for AI professor
    const searchResponse = await youtube.search.list({
      part: ['snippet'],
      q: topic,
      type: ['video'],
      maxResults: 30,
      order: 'relevance',
    });

    const videos = searchResponse.data.items || [];
    
    // Group videos by channel to create mentors
    const channelMap = new Map<string, {
      channelId: string;
      channelTitle: string;
      description: string;
      thumbnail: string;
      lessons: LessonContent[];
    }>();

    for (const item of videos) {
      if (!item.snippet) continue;
      
      const channelId = item.snippet.channelId || '';
      const channelTitle = item.snippet.channelTitle || '';
      
      if (!channelMap.has(channelId)) {
        channelMap.set(channelId, {
          channelId,
          channelTitle,
          description: item.snippet.description || '',
          thumbnail: item.snippet.thumbnails?.default?.url || '',
          lessons: []
        });
      }

      // Create lesson content for AI professor to teach
      const lesson: LessonContent = {
        id: item.id?.videoId || '',
        title: item.snippet.title || '',
        description: item.snippet.description || '',
        duration: '0:00', // Will be filled by video details
        content: generateLessonContent(item.snippet.title || '', item.snippet.description || '', topic),
        source: 'youtube',
        sourceUrl: `https://www.youtube.com/watch?v=${item.id?.videoId}`,
        difficulty: determineDifficulty(item.snippet.title || '', item.snippet.description || ''),
        topics: extractTopics(item.snippet.title || '', item.snippet.description || '')
      };

      channelMap.get(channelId)!.lessons.push(lesson);
    }

    // Get detailed video information and channel details
    const mentors: Mentor[] = [];
    
    for (const [channelId, channelData] of channelMap) {
      if (channelData.lessons.length === 0) continue;

      try {
        // Get channel details
        const channelResponse = await youtube.channels.list({
          part: ['snippet', 'statistics'],
          id: [channelId],
        });

        const channel = channelResponse.data.items?.[0];
        const stats = channel?.statistics;

        // Get video details for duration
        const videoIds = channelData.lessons.map(l => l.id);
        const videoResponse = await youtube.videos.list({
          part: ['contentDetails', 'statistics'],
          id: videoIds,
        });

        // Update lessons with duration
        const videoDetails = videoResponse.data.items || [];
        for (const lesson of channelData.lessons) {
          const details = videoDetails.find(v => v.id === lesson.id);
          if (details) {
            lesson.duration = formatDuration(details.contentDetails?.duration || 'PT0S');
          }
        }

        const mentor: Mentor = {
          id: channelId,
          name: channelData.channelTitle,
          channelTitle: channelData.channelTitle,
          channelId,
          description: channel?.snippet?.description || channelData.description,
          thumbnail: channel?.snippet?.thumbnails?.medium?.url || channelData.thumbnail,
          subscriberCount: stats?.subscriberCount || '0',
          videoCount: stats?.videoCount || '0',
          tags: extractTags(channelData.description),
          lessons: channelData.lessons.slice(0, 8), // Limit to 8 lessons per mentor
          teachingStyle: generateTeachingStyle(channelData.channelTitle, channelData.description),
          expertise: extractExpertise(channelData.description, channelData.lessons)
        };

        mentors.push(mentor);
      } catch (error) {
        console.error(`Error fetching details for channel ${channelId}:`, error);
        // Still add mentor with basic info
        mentors.push({
          id: channelId,
          name: channelData.channelTitle,
          channelTitle: channelData.channelTitle,
          channelId,
          description: channelData.description,
          thumbnail: channelData.thumbnail,
          subscriberCount: '0',
          videoCount: '0',
          tags: extractTags(channelData.description),
          lessons: channelData.lessons.slice(0, 8),
          teachingStyle: generateTeachingStyle(channelData.channelTitle, channelData.description),
          expertise: extractExpertise(channelData.description, channelData.lessons)
        });
      }
    }

    // Sort mentors by lesson count and relevance
    mentors.sort((a, b) => b.lessons.length - a.lessons.length);

    return {
      mentors: mentors.slice(0, 6) // Limit to 6 mentors
    };

  } catch (error) {
    console.error('YouTube API Error:', error);
    
    // Fallback: return empty results
    return {
      mentors: []
    };
  }
}

export async function getMentorLessons(mentorId: string, topic: string): Promise<LessonContent[]> {
  try {
    // Check if YouTube API key is available
    if (!process.env.NEXT_PUBLIC_YOUTUBE_API_KEY) {
      console.log('YouTube API key not found, using fallback lessons');
      return generateMockLessons(topic, 8);
    }

    const searchResponse = await youtube.search.list({
      part: ['snippet'],
      q: `${topic} channel:${mentorId}`,
      type: ['video'],
      maxResults: 15,
      order: 'relevance',
    });

    const lessons: LessonContent[] = [];
    const videoIds: string[] = [];

    for (const item of searchResponse.data.items || []) {
      if (!item.snippet || !item.id?.videoId) continue;
      
      videoIds.push(item.id.videoId);
      
      const lesson: LessonContent = {
        id: item.id.videoId,
        title: item.snippet.title || '',
        description: item.snippet.description || '',
        duration: '0:00',
        content: generateLessonContent(item.snippet.title || '', item.snippet.description || '', topic),
        source: 'youtube',
        sourceUrl: `https://www.youtube.com/watch?v=${item.id.videoId}`,
        difficulty: determineDifficulty(item.snippet.title || '', item.snippet.description || ''),
        topics: extractTopics(item.snippet.title || '', item.snippet.description || '')
      };
      
      lessons.push(lesson);
    }

    // Get video details for duration
    if (videoIds.length > 0) {
      const videoResponse = await youtube.videos.list({
        part: ['contentDetails', 'statistics'],
        id: videoIds,
      });

      const videoDetails = videoResponse.data.items || [];
      for (const lesson of lessons) {
        const details = videoDetails.find(v => v.id === lesson.id);
        if (details) {
          lesson.duration = formatDuration(details.contentDetails?.duration || 'PT0S');
        }
      }
    }

    return lessons;
  } catch (error) {
    console.error('Error fetching mentor lessons:', error);
    return [];
  }
}

function formatDuration(duration: string): string {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '0:00';

  const hours = parseInt(match[1] || '0');
  const minutes = parseInt(match[2] || '0');
  const seconds = parseInt(match[3] || '0');

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  } else {
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}

function generateLessonContent(title: string, description: string, topic: string): string {
  // Generate structured lesson content for AI professor to teach
  const content = `
# ${title}

## Overview
${description.substring(0, 200)}...

## Key Concepts
- Core concepts related to ${topic}
- Practical examples and applications
- Best practices and common patterns

## Learning Objectives
By the end of this lesson, you will understand:
- The fundamental concepts of ${topic}
- How to apply these concepts in practice
- Common use cases and real-world applications

## Lesson Content
This lesson covers the essential aspects of ${topic} with clear explanations, examples, and hands-on practice opportunities.

## Practice Exercises
- Interactive examples
- Coding challenges
- Problem-solving scenarios

## Summary
A comprehensive review of what you've learned and how to apply it further.
  `.trim();
  
  return content;
}

function determineDifficulty(title: string, description: string): 'beginner' | 'intermediate' | 'advanced' {
  const text = (title + ' ' + description).toLowerCase();
  
  if (text.includes('beginner') || text.includes('introduction') || text.includes('basics') || text.includes('tutorial')) {
    return 'beginner';
  }
  
  if (text.includes('advanced') || text.includes('expert') || text.includes('complex') || text.includes('master')) {
    return 'advanced';
  }
  
  return 'intermediate';
}

function extractTopics(title: string, description: string): string[] {
  const text = (title + ' ' + description).toLowerCase();
  const commonTopics = [
    'javascript', 'python', 'react', 'nodejs', 'html', 'css', 'sql', 'mongodb',
    'algorithms', 'data structures', 'machine learning', 'web development',
    'mobile development', 'devops', 'cloud computing', 'database design',
    'api development', 'testing', 'deployment', 'security'
  ];
  
  const foundTopics: string[] = [];
  for (const topic of commonTopics) {
    if (text.includes(topic)) {
      foundTopics.push(topic);
    }
  }
  
  return foundTopics.slice(0, 5);
}

function generateTeachingStyle(channelTitle: string, description: string): string {
  const text = (channelTitle + ' ' + description).toLowerCase();
  
  if (text.includes('code') || text.includes('programming') || text.includes('coding')) {
    return 'Hands-on coding with practical examples and step-by-step guidance';
  }
  
  if (text.includes('theory') || text.includes('concept') || text.includes('explanation')) {
    return 'Conceptual learning with detailed explanations and visual aids';
  }
  
  if (text.includes('project') || text.includes('build') || text.includes('create')) {
    return 'Project-based learning with real-world applications';
  }
  
  return 'Interactive teaching with clear explanations and practical examples';
}

function extractExpertise(description: string, lessons: LessonContent[]): string[] {
  const expertise: string[] = [];
  const text = description.toLowerCase();
  
  // Extract from description
  if (text.includes('javascript') || text.includes('js')) expertise.push('JavaScript');
  if (text.includes('python')) expertise.push('Python');
  if (text.includes('react')) expertise.push('React');
  if (text.includes('node')) expertise.push('Node.js');
  if (text.includes('web development')) expertise.push('Web Development');
  if (text.includes('data structure')) expertise.push('Data Structures');
  if (text.includes('algorithm')) expertise.push('Algorithms');
  if (text.includes('machine learning')) expertise.push('Machine Learning');
  
  // Extract from lesson topics
  const allTopics = lessons.flatMap(lesson => lesson.topics);
  const uniqueTopics = [...new Set(allTopics)];
  expertise.push(...uniqueTopics.slice(0, 3));
  
  return [...new Set(expertise)].slice(0, 5);
}

function extractTags(description: string): string[] {
  const commonTags = ['programming', 'tutorial', 'coding', 'web development', 'javascript', 'python', 'react', 'nodejs', 'data structures', 'algorithms'];
  const tags: string[] = [];
  
  for (const tag of commonTags) {
    if (description.toLowerCase().includes(tag)) {
      tags.push(tag);
    }
  }
  
  return tags.slice(0, 5); // Limit to 5 tags
}

function getFallbackMentors(topic: string): SearchResult {
  // Create mock mentors for demonstration
  const mockMentors: Mentor[] = [
    {
      id: 'mentor-1',
      name: `Professor ${topic} Expert`,
      channelTitle: `${topic} Master`,
      channelId: 'channel-1',
      description: `Expert in ${topic} with 10+ years of teaching experience. Specializes in practical, hands-on learning approaches.`,
      thumbnail: `https://ui-avatars.com/api/?name=${encodeURIComponent(topic)}&background=2196F3&color=fff`,
      subscriberCount: '50000',
      videoCount: '200',
      tags: [topic, 'programming', 'tutorial', 'education'],
      lessons: generateMockLessons(topic, 5),
      teachingStyle: 'Interactive teaching with clear explanations and practical examples',
      expertise: [topic, 'Programming', 'Education', 'Mentoring']
    },
    {
      id: 'mentor-2',
      name: `Dr. ${topic} Specialist`,
      channelTitle: `${topic} Academy`,
      channelId: 'channel-2',
      description: `PhD in Computer Science with extensive experience in ${topic}. Focuses on fundamental concepts and advanced applications.`,
      thumbnail: `https://ui-avatars.com/api/?name=Dr+${encodeURIComponent(topic)}&background=4CAF50&color=fff`,
      subscriberCount: '75000',
      videoCount: '150',
      tags: [topic, 'computer science', 'algorithms', 'theory'],
      lessons: generateMockLessons(topic, 4),
      teachingStyle: 'Conceptual learning with detailed explanations and visual aids',
      expertise: [topic, 'Computer Science', 'Algorithms', 'Research']
    },
    {
      id: 'mentor-3',
      name: `Senior ${topic} Developer`,
      channelTitle: `${topic} Code Lab`,
      channelId: 'channel-3',
      description: `Senior software engineer with real-world experience in ${topic}. Teaches through project-based learning and industry best practices.`,
      thumbnail: `https://ui-avatars.com/api/?name=Senior+${encodeURIComponent(topic)}&background=FF9800&color=fff`,
      subscriberCount: '30000',
      videoCount: '100',
      tags: [topic, 'software engineering', 'projects', 'industry'],
      lessons: generateMockLessons(topic, 6),
      teachingStyle: 'Project-based learning with real-world applications',
      expertise: [topic, 'Software Engineering', 'Industry Experience', 'Best Practices']
    }
  ];

  return {
    mentors: mockMentors
  };
}

function generateMockLessons(topic: string, count: number): LessonContent[] {
  const lessons: LessonContent[] = [];
  
  for (let i = 1; i <= count; i++) {
    lessons.push({
      id: `lesson-${i}`,
      title: `${topic} Fundamentals - Part ${i}`,
      description: `Learn the essential concepts of ${topic} in this comprehensive lesson. Covers theory, practical examples, and hands-on exercises.`,
      duration: `${Math.floor(Math.random() * 30) + 10}:00`,
      content: generateLessonContent(`${topic} Fundamentals - Part ${i}`, `Learn the essential concepts of ${topic}`, topic),
      source: 'youtube',
      sourceUrl: `https://example.com/lesson-${i}`,
      difficulty: i <= 2 ? 'beginner' : i <= 4 ? 'intermediate' : 'advanced',
      topics: [topic, 'programming', 'tutorial']
    });
  }
  
  return lessons;
}
