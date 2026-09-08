import React from 'react'

export default function VocabularyCards({ words, onOpenDetail, onPronounce, onSave }) {
  if (!words || words.length === 0) return (
    <div className="col-span-full text-center py-20">
      <div className="text-6xl mb-4">📚</div>
      <p className="text-gray-500 dark:text-gray-400">আপনি এখনো কোনো Lesson Select করেননি</p>
      <h3 className="text-2xl font-bold mt-2 text-dark dark:text-white">একটি Lesson Select করুন</h3>
    </div>
  )
  return (
    <>
      {words.map((word, index) => (
        <div key={word.id} className="bg-white dark:bg-gray-900 rounded-2xl p-6 card-hover shadow-sm border border-gray-100 dark:border-gray-800 animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
          <div className="text-center mb-4">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{word.word || 'Unknown'}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Meaning / Pronunciation</p>
            <p className="text-xl font-semibold mt-2 text-primary dark:text-secondary">{word.meaning || word.pronunciation || 'N/A'}</p>
          </div>
          <div className="flex justify-between items-center mt-6">
            <button onClick={() => onOpenDetail(word.id)} className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 hover:bg-blue-200 transition"><i className="fas fa-info-circle"></i></button>
            <button onClick={() => onPronounce(word.word)} className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 hover:bg-green-200 transition"><i className="fas fa-volume-up"></i></button>
            <button onClick={() => onSave(word)} className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center text-red-500 dark:text-red-400 hover:bg-red-200 transition"><i className="fas fa-heart"></i></button>
          </div>
        </div>
      ))}
    </>
  )
}