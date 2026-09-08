import React from 'react'

export default function BlogSection() {
  const posts = [
    { img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=200&fit=crop', tag: 'Tips', date: 'Jan 15, 2024', title: '10 Daily Habits to Improve Your English', desc: 'Discover simple routines that will boost your language skills dramatically...' },
    { img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=200&fit=crop', tag: 'Grammar', date: 'Jan 12, 2024', title: 'Master English Tenses in 30 Days', desc: 'A comprehensive guide to understanding and using all English tenses...' },
    { img: 'https://images.unsplash.com/photo-1522661067900-ab829854a57f?w=400&h=200&fit=crop', tag: 'Speaking', date: 'Jan 10, 2024', title: 'How to Speak English Fluently', desc: 'Proven techniques to overcome speaking anxiety and build confidence...' },
  ]
  return (
    <section className="py-20 bg-light dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-dark dark:text-white">Latest Tips & <span className="gradient-text">Articles</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Stay updated with our latest blog posts about English learning strategies and tips.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-950 rounded-2xl overflow-hidden shadow-lg card-hover">
              <img src={post.img} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded-full font-medium">{post.tag}</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="font-bold text-lg mb-2 text-dark dark:text-white">{post.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{post.desc}</p>
                <button className="text-primary font-medium hover:underline">Read More →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}