"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/components/AuthProvider';

export default function Home() {
  const { user, loading: authLoading } = useAuth();
  const [selectedAvatar, setSelectedAvatar] = useState('male');
  const [selectedVoice, setSelectedVoice] = useState('en-US');
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [courseTopic, setCourseTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const avatars = [
    { id: 'male', name: 'Professor Alex', image: '/male.glb', description: 'Friendly and engaging' },
    { id: 'female', name: 'Professor Sarah', image: '/female.glb', description: 'Professional and clear' },
    { id: 'girl', name: 'Professor Maya', image: '/avatars/girl.glb', description: 'Energetic and modern' },
    { id: 'man', name: 'Professor David', image: '/avatars/man.glb', description: 'Experienced and wise' }
  ];

  const voices = [
    { id: 'en-US', name: 'English (US)', flag: '🇺🇸' },
    { id: 'en-GB', name: 'English (UK)', flag: '🇬🇧' },
    { id: 'es-ES', name: 'Spanish', flag: '🇪🇸' },
    { id: 'fr-FR', name: 'French', flag: '🇫🇷' },
    { id: 'de-DE', name: 'German', flag: '🇩🇪' },
    { id: 'it-IT', name: 'Italian', flag: '🇮🇹' }
  ];

  const handleStartLearning = async () => {
    if (!courseTopic.trim()) {
      alert('Please enter a course topic!');
      return;
    }

    setIsLoading(true);
    
    // Save user preferences to localStorage
    const userPreferences = {
      avatar: selectedAvatar,
      voice: selectedVoice,
      language: selectedLanguage,
      courseTopic: courseTopic.trim()
    };
    
    localStorage.setItem('aiProfessorPreferences', JSON.stringify(userPreferences));
    
    // Navigate to lesson page
    router.push(`/lesson?topic=${encodeURIComponent(courseTopic.trim())}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">AI</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">AI Professor</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/courses" className="text-gray-600 hover:text-gray-900">Courses</Link>
              <Link href="/admin" className="text-gray-600 hover:text-gray-900">Admin</Link>
              <Link href="#features" className="text-gray-600 hover:text-gray-900">Features</Link>
              <Link href="#about" className="text-gray-600 hover:text-gray-900">About</Link>
            </nav>
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="text-gray-600 hover:text-gray-900"
                  >
                    Dashboard
                  </Link>
                  <span className="text-gray-600">Welcome, {user.email}</span>
                  <Link
                    href="/auth"
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                  >
                    Logout
                  </Link>
                </>
              ) : (
                <Link
                  href="/auth"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Learn with Your
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> AI Professor</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Experience personalized learning with our 3D AI Professor. Choose your avatar, select your voice, 
            and start learning any topic with interactive lessons and real-time feedback.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <Link 
              href="/courses" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              🚀 Browse Courses
            </Link>
            {user ? (
              <Link 
                href="/dashboard" 
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                👤 Dashboard
              </Link>
            ) : (
              <Link 
                href="/auth" 
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                🔐 Login
              </Link>
            )}
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Configure Your Learning Experience</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Avatar Selection */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Your AI Professor</h3>
              <div className="grid grid-cols-2 gap-4">
                {avatars.map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => setSelectedAvatar(avatar.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedAvatar === avatar.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-4xl mb-2">👨‍🏫</div>
                    <div className="font-medium text-gray-900">{avatar.name}</div>
                    <div className="text-sm text-gray-600">{avatar.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Voice & Language Selection */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Voice & Language</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {voices.map((voice) => (
                      <option key={voice.id} value={voice.name}>
                        {voice.flag} {voice.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Voice Type</label>
                  <select
                    value={selectedVoice}
                    onChange={(e) => setSelectedVoice(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {voices.map((voice) => (
                      <option key={voice.id} value={voice.id}>
                        {voice.flag} {voice.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Course Topic Input */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">What would you like to learn?</h3>
            <div className="flex gap-4">
              <input
                type="text"
                value={courseTopic}
                onChange={(e) => setCourseTopic(e.target.value)}
                placeholder="e.g., JavaScript, Machine Learning, History, Physics..."
                className="flex-1 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
              <button
                onClick={handleStartLearning}
                disabled={isLoading || !courseTopic.trim()}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isLoading ? 'Starting...' : 'Start Learning'}
              </button>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">3D AI Professor</h3>
            <p className="text-gray-600">Interactive 3D avatar that teaches with realistic animations and lip-sync</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Personalized Learning</h3>
            <p className="text-gray-600">Customized lessons based on your chosen topic and learning preferences</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Progress Tracking</h3>
            <p className="text-gray-600">Track your learning progress and achievements in real-time</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 AI Professor. Built with Next.js, Three.js, and AI.</p>
        </div>
      </footer>
    </div>
  );
}