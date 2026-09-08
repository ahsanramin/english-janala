import React, { useState, useEffect, useCallback } from 'react'
import Hero from '../components/Hero'
import FeaturedCourses from '../components/FeaturedCourses'
import ExpertsSection from '../components/ExpertsSection'
import CategoriesSection from '../components/CategoriesSection'
import HowItWorks from '../components/HowItWorks'
import WhyTrustSection from '../components/WhyTrustSection'
import StatsSection from '../components/StatsSection'
import TestimonialsSection from '../components/TestimonialsSection'
import BlogSection from '../components/BlogSection'
import PricingSection from '../components/PricingSection'
import AdminSection from '../components/AdminSection'
import FaqSection from '../components/FaqSection'
import CtaSection from '../components/CtaSection'
import ContactSection from '../components/ContactSection'
import LevelButtons from '../components/LevelButtons'
import VocabularyCards from '../components/VocabularyCards'
import WordDetailModal from '../components/WordDetailModal'
import SearchBar from '../components/SearchBar'
import SavedWordsSection from '../components/SavedWordsSection'
import LoadingSpinner from '../components/LoadingSpinner'
import Toast from '../components/Toast'
import { useVocabulary } from '../hooks/useVocabulary'
import { useToast } from '../hooks/useToast'

export default function Home() {
  const { levels, words, allWords, selectedLevel, loading, error, selectedWord, modalOpen, savedWords, loadLevels, loadWordsByLevel, openWordDetail, closeModal, saveWord, removeSavedWord, searchWords } = useVocabulary()
  const { toasts, showToast } = useToast()
  const [searchTerm, setSearchTerm] = useState('')

  const handleLevelSelect = useCallback((levelId) => { loadWordsByLevel(levelId); setSearchTerm('') }, [loadWordsByLevel])
  const handleSearch = useCallback((term) => setSearchTerm(term), [])
  const handlePronounce = useCallback((word) => {
    if (!word) return
    const utterance = new SpeechSynthesisUtterance(word)
    utterance.lang = 'en-EN'
    utterance.rate = 0.9
    window.speechSynthesis.speak(utterance)
    showToast(`Pronouncing: ${word}`, 'info')
  }, [showToast])

  const handleSaveWord = useCallback((word) => {
    const exists = savedWords.find(w => w.id === word.id)
    if (exists) { showToast('Word already saved!', 'info'); return }
    saveWord(word)
    showToast('Word saved successfully!', 'success')
  }, [savedWords, saveWord, showToast])

  const handleRemoveWord = useCallback((wordId) => { removeSavedWord(wordId); showToast('Word removed from saved!', 'info') }, [removeSavedWord, showToast])
  const displayedWords = searchTerm ? searchWords(searchTerm) : words

  useEffect(() => { if (error) showToast(error, 'error') }, [error, showToast])

  return (
    <div>
      <Hero />
      <FeaturedCourses />
      <ExpertsSection />
      <CategoriesSection />
      <HowItWorks />
      <WhyTrustSection />
      <StatsSection />
      <TestimonialsSection />
      <BlogSection />
      <PricingSection />
      <AdminSection />
      <FaqSection />
      <CtaSection />
      <ContactSection />

      <section id="learn-section" className="py-20 bg-light dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12"><h2 className="text-4xl font-bold mb-2 text-dark dark:text-white">Let's Learn <span className="gradient-text">Vocabularies</span></h2></div>
          <SearchBar onSearch={handleSearch} />
          <LevelButtons levels={levels} selectedLevel={selectedLevel} onSelectLevel={handleLevelSelect} loading={loading} error={error} onRetry={loadLevels} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? <LoadingSpinner show={true} text="Loading vocabulary..." /> : displayedWords.length > 0 ? <VocabularyCards words={displayedWords} onOpenDetail={openWordDetail} onPronounce={handlePronounce} onSave={handleSaveWord} /> : (
              <div className="col-span-full text-center py-20"><div className="text-6xl mb-4">📚</div><p className="text-gray-500 dark:text-gray-400">আপনি এখনো কোনো Lesson Select করেননি</p><h3 className="text-2xl font-bold mt-2 text-dark dark:text-white">একটি Lesson Select করুন</h3></div>
            )}
          </div>
          <SavedWordsSection savedWords={savedWords} onPronounce={handlePronounce} onRemove={handleRemoveWord} />
        </div>
      </section>
      <WordDetailModal isOpen={modalOpen} word={selectedWord} onClose={closeModal} loading={loading} />
      <Toast toasts={toasts} />
    </div>
  )
}