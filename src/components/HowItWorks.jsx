import React from 'react'

export default function HowItWorks() {
  const steps = [
    { num: '1', icon: '📝', title: 'Create Account', desc: 'Sign up quickly with your email or social media account.' },
    { num: '2', icon: '📖', title: 'Choose Lesson', desc: 'Select from our curated lessons based on your level.' },
    { num: '3', icon: '🚀', title: 'Start Learning', desc: 'Track your progress and achieve your language goals.' },
  ]
  return (
    <section className="py-20 bg-light dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-dark dark:text-white">How It <span className="gradient-text">Works</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Start learning in just three simple steps. No complicated setup required.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative bg-white dark:bg-gray-950 rounded-2xl p-8 card-hover shadow-lg text-center">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">{step.num}</div>
              <div className="text-5xl mb-4">{step.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-dark dark:text-white">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}