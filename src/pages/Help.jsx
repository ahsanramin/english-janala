import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Help() {
  const [openIndex, setOpenIndex] = useState(null)
  const faqs = [
    { q: 'How do I create an account?', a: 'Click on "Get Started" button on the homepage, fill in your details, and you\'re ready to go!' },
    { q: 'How do I reset my password?', a: 'Go to the login page, click "Forgot Password", and follow the instructions sent to your email.' },
    { q: 'How do I track my progress?', a: 'Your dashboard shows your completed lessons, saved words, and overall progress percentage.' },
    { q: 'Can I download lessons?', a: 'Premium users can download lessons for offline access. Basic users can access all content online.' },
  ]
  const toggleFaq = (idx) => setOpenIndex(openIndex === idx ? null : idx)
  return (
    <div className="pt-20">
      <section className="pt-12 pb-20 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-dark dark:text-white">Help <span className="gradient-text">Center</span></h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Find answers to common questions or contact our support team.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-light dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
                <button onClick={() => toggleFaq(idx)} className="w-full flex items-center justify-between text-left">
                  <span className="font-semibold text-dark dark:text-white">{faq.q}</span>
                  <i className={`fas fa-chevron-down transition-transform text-dark dark:text-white ${openIndex === idx ? 'rotate-180' : ''}`}></i>
                </button>
                {openIndex === idx && <p className="mt-3 text-gray-600 dark:text-gray-400 text-sm animate-fade-in">{faq.a}</p>}
              </div>
            ))}
          </div>
          <div className="mt-12 bg-gradient-to-r from-primary to-purple-600 rounded-2xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Still Need Help?</h2>
            <p className="text-white/80 mb-6">Our support team is here to assist you 24/7.</p>
            <Link to="/contact" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 py-3 rounded-xl font-bold inline-block transition-all duration-300">Contact Support</Link>
          </div>
        </div>
      </section>
    </div>
  )
}