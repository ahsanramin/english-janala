import React from 'react'
import BlogSection from '../components/BlogSection'

export default function Blog() {
  return (
    <div className="pt-20">
      <section className="pt-12 pb-12 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4 text-dark dark:text-white">Latest <span className="gradient-text">Articles</span></h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Tips, strategies, and insights for mastering English.</p>
        </div>
      </section>
      <BlogSection />
    </div>
  )
}