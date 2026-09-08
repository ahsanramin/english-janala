import React from 'react'

export default function TestimonialsSection() {
  const testimonials = [
    { img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop', name: 'Rahim Uddin', role: 'Student', text: 'English Janala changed my life! I went from basic English to fluent conversation in just 6 months.' },
    { img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop', name: 'Karim Ahmed', role: 'Business Owner', text: 'The interactive lessons are amazing. The pronunciation feature helped me improve my accent significantly.' },
    { img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop', name: 'Fatima Rahman', role: 'University Student', text: 'The vocabulary section is incredible! I learned 500+ new words in just two months.' },
  ]
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-dark dark:text-white">Client <span className="gradient-text">Testimonials</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">See what our students say about their learning experience with us.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-light dark:bg-gray-900 rounded-2xl p-6 card-hover border border-gray-100 dark:border-gray-800">
              <div className="flex items-center mb-4">
                <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                <div><h4 className="font-bold text-sm text-dark dark:text-white">{t.name}</h4><p className="text-xs text-gray-500 dark:text-gray-400">{t.role}</p></div>
              </div>
              <div className="text-yellow-400 mb-3">★★★★★</div>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}