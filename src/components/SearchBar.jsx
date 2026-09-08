import React from 'react'

export default function SearchBar({ onSearch }) {
  return (
    <div className="max-w-xl mx-auto mb-8">
      <div className="relative">
        <input type="text" placeholder="Search vocabulary..." onChange={(e) => onSearch(e.target.value)} className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white focus:border-primary outline-none transition-all duration-300 pr-12" />
        <i className="fas fa-search absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
    </div>
  )
}