'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Challenge {
  _id: string;
  slug: string;
  title: string;
  description: string;
  apiInteraction: string;
  buggyCode: string;
}

export default function ChallengePage() {
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [solution, setSolution] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    async function fetchChallenge() {
      try {
        const response = await fetch('/api/challenges/backend-bug-1');
        if (!response.ok) {
          throw new Error('Failed to fetch challenge');
        }
        const data = await response.json();
        setChallenge(data);
      } catch (err) {
        setError('Failed to load challenge. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchChallenge();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!solution.trim()) {
      setError('Please enter your solution before submitting.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/solutions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          challengeSlug: 'backend-bug-1',
          solution,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit solution');
      }

      setSubmitted(true);
    } catch (err) {
      setError('Failed to submit solution. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-6"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6 mb-6"></div>
            <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded mb-6"></div>
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !challenge) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8">
          <div className="text-red-500 dark:text-red-400 mb-4">{error}</div>
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Solution Submitted!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Your solution has been submitted successfully. Let's see how it compares to the expert solution.
          </p>
          <Link href="/solution/backend-bug-1" className="btn btn-primary">
            View Expert Solution
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{challenge?.title}</h2>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Problem Statement</h3>
            <p className="text-gray-600 dark:text-gray-300">{challenge?.description}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">API Interaction</h3>
            <p className="text-gray-600 dark:text-gray-300">{challenge?.apiInteraction}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Buggy Code</h3>
            <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-md overflow-auto">
              <pre className="font-mono text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
                {challenge?.buggyCode}
              </pre>
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Your Solution</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Paste your fixed code below. Focus on fixing the bug while maintaining the original structure.
              </p>
              <textarea
                className="w-full h-64 p-4 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-100 dark:bg-gray-900 font-mono text-sm text-gray-800 dark:text-gray-200"
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                placeholder="Paste your fixed code here..."
              />
            </div>
            
            {error && (
              <div className="text-red-500 dark:text-red-400 mb-4">{error}</div>
            )}
            
            <div className="flex justify-between">
              <Link href="/" className="btn btn-outline">
                Back to Home
              </Link>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Solution'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}