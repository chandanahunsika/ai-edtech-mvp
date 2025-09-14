"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function AdminPage() {
  const [isSeeding, setIsSeeding] = useState(false);
  const [message, setMessage] = useState('');

  const handleSeedData = async () => {
    setIsSeeding(true);
    setMessage('');
    
    try {
      const response = await fetch('/api/seed-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      const result = await response.json();
      
      if (result.success) {
        setMessage(`✅ ${result.message} - ${result.courses} courses and ${result.mentors} mentors added!`);
      } else {
        setMessage(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      setMessage(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
            <Link
              href="/"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              ← Back to Home
            </Link>
          </div>

          <div className="space-y-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h2 className="text-lg font-semibold text-yellow-800 mb-2">Database Setup</h2>
              <p className="text-yellow-700 mb-4">
                This will add sample courses and mentors to your Firebase database. 
                Make sure you have Firebase configured in your environment variables.
              </p>
              
              <button
                onClick={handleSeedData}
                disabled={isSeeding}
                className="bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSeeding ? 'Seeding Data...' : 'Seed Sample Data'}
              </button>
            </div>

            {message && (
              <div className={`p-4 rounded-lg ${
                message.includes('✅') ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                {message}
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h2 className="text-lg font-semibold text-blue-800 mb-2">Next Steps</h2>
              <ul className="text-blue-700 space-y-2">
                <li>• <Link href="/courses" className="underline hover:no-underline">Browse Courses</Link> - View all available courses</li>
                <li>• <Link href="/auth" className="underline hover:no-underline">Login/Signup</Link> - Create an account to track progress</li>
                <li>• Test the course search functionality</li>
                <li>• Try selecting different mentors for courses</li>
              </ul>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">Firebase Setup</h2>
              <p className="text-gray-700 mb-2">
                If you haven't set up Firebase yet, you'll need to:
              </p>
              <ol className="text-gray-700 space-y-1 list-decimal list-inside">
                <li>Create a Firebase project at <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">console.firebase.google.com</a></li>
                <li>Enable Firestore Database</li>
                <li>Enable Authentication (Email/Password)</li>
                <li>Add your Firebase config to <code className="bg-gray-200 px-1 rounded">.env.local</code></li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
