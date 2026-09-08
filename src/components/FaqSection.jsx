import React, { useState } from 'react'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null)
  const faqs = [
    { q: 'How can I start learning English on this website?', a: 'Simply create a free account, choose your desired course or lesson level, and start learning immediately! Our structured courses guide you step by step.' },
    { q: 'Is this website free to use?', a: 'Yes! We offer free basic courses for all users. For advanced features and premium content, you can upgrade to our Pro or Premium plans.' },
    { q: 'Do I need to create an account?', a: 'While you can explore some features without an account, creating a free account is necessary to track your progress, save vocabulary, and access all lessons.' },
    { q: 'How can I build my English vocabulary?', a: 'We provide interactive vocabulary lessons with pronunciation, examples, and quizzes. Our spaced repetition system helps you retain words long-term.' },
    { q: 'Do you offer certificates for completed courses?', a: 'Yes! Upon completing any paid course with a passing grade, you\'ll receive a verified certificate that you can share on LinkedIn and your resume.' },
  ]
  const toggleFaq = (idx) => setOpenIndex(openIndex === idx ? null : idx)
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-dark dark:text-white">Frequently Asked <span className="gradient-text">Questions</span></h2>
          <p className="text-gray-600 dark:text-gray-400">Everything you need to know about our platform.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-light dark:bg-gray-900 rounded-xl p-5 card-hover border border-gray-100 dark:border-gray-800">
              <button onClick={() => toggleFaq(idx)} className="w-full flex items-center justify-between text-left">
                <span className="font-semibold text-dark dark:text-white">{faq.q}</span>
                <i className={`fas fa-chevron-down transition-transform text-dark dark:text-white ${openIndex === idx ? 'rotate-180' : ''}`}></i>
              </button>
              {openIndex === idx && <p className="mt-3 text-gray-600 dark:text-gray-400 text-sm animate-fade-in">{faq.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}