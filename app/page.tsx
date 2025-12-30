import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Welcome to Next.js on AWS Amplify
        </h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          A production-ready Next.js application configured for AWS Amplify deployment
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-primary-600">🚀 Fast & Modern</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Built with Next.js 14, React 18, and TypeScript for optimal performance and developer experience.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-primary-600">☁️ AWS Ready</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Pre-configured for AWS Amplify with all necessary build settings and optimizations.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-primary-600">🎨 Beautiful UI</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Styled with Tailwind CSS for a modern, responsive design that works on all devices.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-primary-600">🛠️ MVP Tools</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Includes ESLint, TypeScript, and best practices for a professional development workflow.
            </p>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <Link
            href="/features"
            className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-md"
          >
            View Features
          </Link>
          <a
            href="https://aws.amazon.com/amplify/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Learn About Amplify
          </a>
        </div>
      </div>
    </main>
  )
}

