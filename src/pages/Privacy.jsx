import React from 'react'

export default function Privacy() {
  return (
    <div className="pt-20">
      <section className="pt-12 pb-20 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8 text-center text-dark dark:text-white">Privacy <span className="gradient-text">Policy</span></h1>
          <div className="space-y-8">
            <div className="bg-light dark:bg-gray-900 rounded-xl p-6"><h2 className="text-xl font-bold mb-3 text-dark dark:text-white">1. Information We Collect</h2><p className="text-gray-600 dark:text-gray-400">We collect information you provide directly to us, such as your name, email address, and learning preferences when you create an account or use our services.</p></div>
            <div className="bg-light dark:bg-gray-900 rounded-xl p-6"><h2 className="text-xl font-bold mb-3 text-dark dark:text-white">2. How We Use Your Information</h2><p className="text-gray-600 dark:text-gray-400">We use your information to provide, maintain, and improve our services, personalize your learning experience, and communicate with you about updates and offers.</p></div>
            <div className="bg-light dark:bg-gray-900 rounded-xl p-6"><h2 className="text-xl font-bold mb-3 text-dark dark:text-white">3. Data Security</h2><p className="text-gray-600 dark:text-gray-400">We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, or disclosure.</p></div>
            <div className="bg-light dark:bg-gray-900 rounded-xl p-6"><h2 className="text-xl font-bold mb-3 text-dark dark:text-white">4. Cookies</h2><p className="text-gray-600 dark:text-gray-400">We use cookies to remember your preferences and enhance your browsing experience. You can control cookies through your browser settings.</p></div>
            <div className="bg-light dark:bg-gray-900 rounded-xl p-6"><h2 className="text-xl font-bold mb-3 text-dark dark:text-white">5. Contact Us</h2><p className="text-gray-600 dark:text-gray-400">If you have questions about this privacy policy, contact us at support@englishjanala.com.</p></div>
          </div>
        </div>
      </section>
    </div>
  )
}