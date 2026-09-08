import React from 'react'

export default function StatsSection() {
  const stats = [
    { value: '50K+', label: 'Active Students' },
    { value: '120+', label: 'Courses' },
    { value: '4.9⭐', label: 'Average Rating' },
    { value: '15+', label: 'Years Experience' },
  ]
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-2">Our Impact in Numbers</h2>
          <p className="text-white/80">We're proud to have helped thousands of learners worldwide</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-5xl font-extrabold mb-2">{stat.value}</div>
              <div className="text-white/80 font-medium">{stat.label}</div>
              <div className="mt-4 w-16 h-1 bg-white/30 rounded-full mx-auto"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}