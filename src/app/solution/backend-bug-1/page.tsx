'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Solution {
  expertSolution: string;
  bugExplanation: string;
  debuggingProcess: string[];
}

export default function SolutionPage() {
  const [solution, setSolution] = useState<Solution | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchSolution() {
      try {
        const response = await fetch('/api/solutions/backend-bug-1');
        if (!response.ok) {
          throw new Error('Failed to fetch solution');
        }
        const data = await response.json();
        setSolution(data);
      } catch (err) {
        setError('Failed to load solution. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSolution();
  }, []);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-6"></div>
            <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded mb-6"></div>
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6 mb-6"></div>
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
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

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Expert Solution</h2>
          
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Correct Code</h3>
            <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-md overflow-auto">
              <pre className="font-mono text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
                {solution?.expertSolution}
              </pre>
            </div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Bug Explanation</h3>
            <p className="text-gray-600 dark:text-gray-300">
              {solution?.bugExplanation}
            </p>
          </div>
          
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">Debugging Process</h3>
            <ul className="list-disc pl-5 space-y-2">
              {solution?.debuggingProcess.map((step, index) => (
                <li key={index} className="text-gray-600 dark:text-gray-300">{step}</li>
              ))}
            </ul>
          </div>
          
          <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-md mb-8">
            <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300 mb-2">Key Takeaway</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Always be careful with control flow in asynchronous code. Premature returns, especially in callbacks,
              can lead to unexpected behavior and unresponsive APIs.
            </p>
          </div>
          
          <div className="flex justify-between">
            <Link href="/challenge/backend-bug-1" className="btn btn-outline">
              Back to Challenge
            </Link>
            <Link href="/" className="btn btn-primary">
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}