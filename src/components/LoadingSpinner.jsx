import React from 'react'

export default function LoadingSpinner({ show, text }) {
  if (!show) return null
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="loading-spinner"></div>
      <p className="text-gray-500 dark:text-gray-400 mt-4 text-sm">{text || 'Loading...'}</p>
    </div>
  )
}