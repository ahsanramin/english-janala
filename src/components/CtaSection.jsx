import React from 'react'

export default function CtaSection() {
  const scrollToLearn = () => document.getElementById('learn-section')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-purple-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-6">Ready to Transform Your English Skills?</h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Join thousands of happy learners who have already improved their English with our proven methods.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button onClick={scrollToLearn} className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105">Start Free Trial</button>
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105">View Demo</button>
        </div>
        <p className="mt-6 text-white/70 text-sm">No credit card required. Cancel anytime.</p>
      </div>
    </section>
  )
}