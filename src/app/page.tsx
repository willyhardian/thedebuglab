import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
        <div className="p-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Welcome to The Debug Lab</h2>
          
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            The Debug Lab is a platform designed to help students and junior developers improve their
            Express.js backend debugging skills through practical challenges.
          </p>
          
          <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-md mb-8">
            <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300 mb-2">Why Debugging Matters</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Debugging is a critical skill for any developer. While writing code is important,
              the ability to diagnose and fix issues efficiently is what separates great developers
              from good ones.
            </p>
          </div>
          
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">Current Challenge</h3>
          
          <div className="border border-gray-200 dark:border-gray-700 rounded-md p-4 mb-6">
            <h4 className="font-mono text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">Express Route Handler Error</h4>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              The /api/products route returns a 500 error when it should return a list of products.
              Can you find and fix the bug?
            </p>
            
            <Link 
              href="/challenge/backend-bug-1"
              className="btn btn-primary normal-case"
            >
              Start Challenge
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
