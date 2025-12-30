import Link from 'next/link'

export default function Features() {
  const features = [
    {
      title: 'TypeScript Support',
      description: 'Full TypeScript support with strict type checking for better code quality and developer experience.',
      icon: '📘',
    },
    {
      title: 'ESLint Configuration',
      description: 'Pre-configured ESLint with Next.js best practices to catch errors early in development.',
      icon: '✅',
    },
    {
      title: 'Tailwind CSS',
      description: 'Utility-first CSS framework for rapid UI development with a modern design system.',
      icon: '🎨',
    },
    {
      title: 'Server Components',
      description: 'Leverage React Server Components for improved performance and reduced client-side JavaScript.',
      icon: '⚡',
    },
    {
      title: 'AWS Amplify Ready',
      description: 'Optimized build configuration for seamless deployment on AWS Amplify hosting platform.',
      icon: '☁️',
    },
    {
      title: 'Responsive Design',
      description: 'Mobile-first responsive design that works beautifully on all screen sizes and devices.',
      icon: '📱',
    },
  ]

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mb-4"
          >
            ← Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            MVP Tools & Features
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Everything you need to build and deploy a production-ready Next.js application
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h2 className="text-2xl font-semibold mb-3 text-primary-600">
                {feature.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-lg p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Deploy?</h2>
          <p className="text-lg mb-6 opacity-90">
            This application is configured and ready for deployment on AWS Amplify. 
            Simply connect your repository and Amplify will handle the rest.
          </p>
          <div className="flex flex-wrap gap-4">
            <code className="bg-black/30 px-4 py-2 rounded font-mono text-sm">
              npm run build
            </code>
            <code className="bg-black/30 px-4 py-2 rounded font-mono text-sm">
              npm run lint
            </code>
            <code className="bg-black/30 px-4 py-2 rounded font-mono text-sm">
              npm run type-check
            </code>
          </div>
        </div>
      </div>
    </main>
  )
}

