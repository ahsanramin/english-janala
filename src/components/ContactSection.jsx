import React from 'react'

export default function ContactSection() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
    e.target.reset()
  }
  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-dark dark:text-white">Get in <span className="gradient-text">Touch</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white flex-shrink-0"><i className="fas fa-map-marker-alt"></i></div>
              <div><h3 className="font-bold text-dark dark:text-white">Our Office</h3><p className="text-gray-600 dark:text-gray-400">123 Learning Street, Dhaka, Bangladesh</p></div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white flex-shrink-0"><i className="fas fa-envelope"></i></div>
              <div><h3 className="font-bold text-dark dark:text-white">Email Us</h3><p className="text-gray-600 dark:text-gray-400">support@englishjanala.com</p></div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white flex-shrink-0"><i className="fas fa-phone"></i></div>
              <div><h3 className="font-bold text-dark dark:text-white">Call Us</h3><p className="text-gray-600 dark:text-gray-400">+880 1234-567890</p></div>
            </div>
          </div>
          <div className="bg-light dark:bg-gray-900 rounded-2xl p-8 card-hover border border-gray-100 dark:border-gray-800">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="block text-sm font-medium mb-2 text-dark dark:text-white">Your Name</label><input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition" /></div>
              <div><label className="block text-sm font-medium mb-2 text-dark dark:text-white">Email</label><input type="email" required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition" /></div>
              <div><label className="block text-sm font-medium mb-2 text-dark dark:text-white">Subject</label><input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition" /></div>
              <div><label className="block text-sm font-medium mb-2 text-dark dark:text-white">Message</label><textarea rows="4" required className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"></textarea></div>
              <button type="submit" className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-lg">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}