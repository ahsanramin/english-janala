import React from 'react'

export default function About() {
  return (
    <div className="pt-20">
      <section className="pt-12 pb-20 bg-gradient-to-br from-primary to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold mb-6 animate-fade-up">About <span className="text-yellow-400">Us</span></h1>
          <p className="text-xl max-w-2xl mx-auto text-white/80">We are dedicated to making English learning accessible, engaging, and effective for everyone.</p>
        </div>
      </section>
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8 text-dark dark:text-white">Our <span className="gradient-text">Mission</span></h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">At English Janala, we believe that language is the key to unlocking global opportunities. Our mission is to provide high-quality English education through innovative technology and engaging learning methods.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-light dark:bg-gray-900 rounded-2xl p-6 card-hover"><div className="text-4xl mb-4">🎯</div><h3 className="font-bold mb-2 text-dark dark:text-white">Our Goal</h3><p className="text-gray-600 dark:text-gray-400 text-sm">To help 1 million people achieve English fluency by 2030.</p></div>
            <div className="bg-light dark:bg-gray-900 rounded-2xl p-6 card-hover"><div className="text-4xl mb-4">💡</div><h3 className="font-bold mb-2 text-dark dark:text-white">Our Vision</h3><p className="text-gray-600 dark:text-gray-400 text-sm">A world where language barriers don't exist.</p></div>
            <div className="bg-light dark:bg-gray-900 rounded-2xl p-6 card-hover"><div className="text-4xl mb-4">🚀</div><h3 className="font-bold mb-2 text-dark dark:text-white">Our Approach</h3><p className="text-gray-600 dark:text-gray-400 text-sm">Combining proven teaching methods with cutting-edge technology.</p></div>
          </div>
        </div>
      </section>
    </div>
  )
}