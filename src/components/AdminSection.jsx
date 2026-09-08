import React from 'react'

export default function AdminSection() {
  return (
    <section className="py-20 bg-light dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-dark dark:text-white">Meet the <span className="gradient-text">Admin</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">The visionary behind English Janala's success story.</p>
        </div>
        <div className="max-w-2xl mx-auto bg-white dark:bg-gray-950 rounded-2xl p-8 shadow-xl card-hover text-center border border-gray-100 dark:border-gray-800">
          <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop" alt="Admin" className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary object-cover" />
          <h3 className="text-2xl font-bold mb-1 text-dark dark:text-white">John Anderson</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">Founder & CEO</p>
          <p className="text-gray-600 dark:text-gray-400 mb-6">With over 15 years of experience in education technology, John has dedicated his career to making English learning accessible to everyone.</p>
          <div className="flex justify-center space-x-4">
            <a href="#" className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white hover:bg-pink-600 transition"><i className="fab fa-instagram"></i></a>
            <a href="#" className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition"><i className="fab fa-twitter"></i></a>
            <a href="#" className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
      </div>
    </section>
  )
}