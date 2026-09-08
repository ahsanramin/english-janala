import React from 'react'
import ContactSection from '../components/ContactSection'

export default function Contact() {
  return (
    <div className="pt-20">
      <section className="pt-12 pb-12 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4 text-dark dark:text-white">Contact <span className="gradient-text">Us</span></h1>
          <p className="text-gray-600 dark:text-gray-400">We'd love to hear from you!</p>
        </div>
      </section>
      <ContactSection />
    </div>
  )
}