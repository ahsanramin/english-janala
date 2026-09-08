import React from 'react'

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button onClick={toggleTheme}
      className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition">
      {theme === 'dark' ? <i className="fas fa-sun text-lg"></i> : <i className="fas fa-moon text-lg"></i>}
    </button>
  )
}