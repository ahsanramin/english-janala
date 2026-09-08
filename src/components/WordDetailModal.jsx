import React from 'react'

export default function WordDetailModal({ isOpen, word, onClose, loading }) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-up">
        <div className="sticky top-0 bg-white dark:bg-gray-900 p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <h3 className="text-xl font-bold text-dark dark:text-white">Vocabulary Details</h3>
          <button onClick={onClose} className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"><i className="fas fa-times"></i></button>
        </div>
        <div className="p-6">
          {loading ? <div className="loading-spinner mx-auto"></div> : word ? (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2 text-dark dark:text-white">{word.word || 'Unknown'}</h2>
                <p className="text-gray-500 dark:text-gray-400">{word.pronunciation ? `/ ${word.pronunciation} /` : ''}</p>
              </div>
              <div><h4 className="font-bold mb-2 text-dark dark:text-white">Meaning</h4><p className="text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">{word.meaning || 'No meaning available'}</p></div>
              {word.example && <div><h4 className="font-bold mb-2 text-dark dark:text-white">Example</h4><p className="text-gray-700 dark:text-gray-300 bg-blue-50 dark:bg-blue-900/30 rounded-lg p-3 italic">"{word.example}"</p></div>}
              {word.synonyms && word.synonyms.length > 0 && (
                <div><h4 className="font-bold mb-2 text-dark dark:text-white">Synonyms</h4><div className="flex flex-wrap gap-2">{word.synonyms.map((syn, idx) => <span key={idx} className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm">{syn}</span>)}</div></div>
              )}
              <button onClick={onClose} className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all duration-300">Complete Learning</button>
            </div>
          ) : <p className="text-red-500 text-center">Error loading word details.</p>}
        </div>
      </div>
    </div>
  )
}