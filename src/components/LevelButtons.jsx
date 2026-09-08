import React from 'react'

export default function LevelButtons({ levels, selectedLevel, onSelectLevel, loading, error, onRetry }) {
  if (loading) return <div className="flex flex-wrap justify-center gap-3 mb-12"><div className="loading-spinner mx-auto"></div></div>
  if (error && levels.length === 0) return (
    <div className="text-center mb-12 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 max-w-md mx-auto">
      <p className="text-red-600 dark:text-red-400 font-semibold mb-3">Failed to load lessons.</p>
      <button onClick={onRetry} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"><i className="fas fa-redo mr-2"></i>Retry</button>
    </div>
  )
  if (levels.length === 0) return (
    <div className="text-center mb-12 bg-gray-100 dark:bg-gray-800 rounded-xl p-6 max-w-md mx-auto">
      <p className="text-gray-600 dark:text-gray-300 font-semibold mb-3">No lessons available.</p>
      <button onClick={onRetry} className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"><i className="fas fa-redo mr-2"></i>Refresh</button>
    </div>
  )
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {levels.map((level) => {
        const isActive = selectedLevel === level.level_no
        return (
          <button key={level.level_no} onClick={() => onSelectLevel(level.level_no)}
            className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 border-2 flex items-center space-x-2 ${
              isActive
                ? 'bg-primary text-white border-primary shadow-lg transform scale-105'
                : 'border-primary text-primary hover:bg-primary hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-primary'
            }`}>
            <i className="fas fa-book-open"></i><span>Lesson-{level.level_no}</span>
          </button>
        )
      })}
    </div>
  )
}