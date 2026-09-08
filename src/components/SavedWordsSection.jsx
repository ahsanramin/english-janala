import React from 'react'

export default function SavedWordsSection({ savedWords, onPronounce, onRemove }) {
  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold mb-6 flex items-center space-x-2 text-dark dark:text-white">
        <i className="fas fa-heart text-red-500"></i><span>Saved Words</span>
        <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1 rounded-full text-sm font-bold">{savedWords.length}</span>
      </h3>
      {savedWords.length === 0 ? <p className="text-gray-500 dark:text-gray-400 text-center py-10">No saved words yet. Click the heart icon to save words.</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedWords.map((word) => (
            <div key={word.id} className="bg-white dark:bg-gray-900 rounded-2xl p-6 card-hover shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{word.word || 'Unknown'}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{word.meaning || word.pronunciation || 'N/A'}</p>
              </div>
              <div className="flex justify-center gap-3">
                <button onClick={() => onPronounce(word.word)} className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 hover:bg-green-200 transition"><i className="fas fa-volume-up"></i></button>
                <button onClick={() => onRemove(word.id)} className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center text-red-500 dark:text-red-400 hover:bg-red-200 transition"><i className="fas fa-trash"></i></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}