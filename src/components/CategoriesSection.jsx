import React from 'react'

export default function CategoriesSection() {
  const categories = [
    { icon: '📚', title: 'Vocabulary', count: '120' },
    { icon: '✏️', title: 'Writing', count: '85' },
    { icon: '🎯', title: 'Grammar', count: '95' },
    { icon: '🗣️', title: 'Speaking', count: '75' },
    { icon: '🎧', title: 'Listening', count: '60' },
    { icon: '💼', title: 'Business', count: '50' },
  ]
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-dark dark:text-white">Browse by <span className="gradient-text">Category</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Find the perfect course based on your learning goals and interests.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-light dark:bg-gray-900 rounded-2xl p-6 text-center card-hover cursor-pointer border border-gray-100 dark:border-gray-800">
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-semibold text-sm text-dark dark:text-white">{cat.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">{cat.count} courses</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}