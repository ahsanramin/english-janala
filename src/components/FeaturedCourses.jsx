import React from 'react'

export default function FeaturedCourses() {
  const courses = [
    { icon: '🎯', title: 'Basic Vocabulary', desc: 'Learn essential words for daily conversations.', price: '$29' },
    { icon: '💬', title: 'Grammar Mastery', desc: 'Master English grammar rules with practical examples.', price: '$49' },
    { icon: '🎧', title: 'Pronunciation Lab', desc: 'Perfect your accent and speaking skills.', price: '$39' },
  ]
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-dark dark:text-white">Featured <span className="gradient-text">Courses</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Discover our most popular learning paths designed to help you master English quickly and effectively.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <div key={idx} className="bg-light dark:bg-gray-900 rounded-2xl p-6 card-hover border border-gray-100 dark:border-gray-800">
              <div className="text-4xl mb-4">{course.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-dark dark:text-white">{course.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{course.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-primary font-bold text-xl">{course.price}</span>
                <button className="text-primary font-medium hover:underline">Enroll Now →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}