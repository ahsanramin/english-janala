import React from 'react'

export default function Hero() {
  const scrollToLearn = () => document.getElementById('learn-section')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-primary via-indigo-600 to-purple-600 text-white relative overflow-hidden">
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-40 right-1/4 w-24 h-24 bg-white/5 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 animate-fade-up">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse-slow"></span>
              <span className="text-white text-sm font-medium">Trusted by 50,000+ learners</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">English is <span className="text-yellow-400">Easy!!</span></h1>
            <p className="text-xl text-white/90 mb-8 max-w-xl leading-relaxed">আজ থেকে আপনার ইংরেজি শেখার যাত্রা শুরু করুন। আমাদের Interactive Lessons দিয়ে সহজে শিখুন নতুন শব্দ, বাক্য গঠন এবং উচ্চারণ।</p>
            <div className="space-y-4 max-w-md">
              <input type="text" placeholder="Enter Your Name" className="w-full px-5 py-4 rounded-xl bg-white/95 border-2 border-transparent focus:border-yellow-400 outline-none text-gray-800 font-medium transition-all duration-300 shadow-lg" />
              <input type="password" placeholder="Password" className="w-full px-5 py-4 rounded-xl bg-white/95 border-2 border-transparent focus:border-yellow-400 outline-none text-gray-800 font-medium transition-all duration-300 shadow-lg" />
              <button onClick={scrollToLearn} className="w-full py-4 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3">
                <i className="fas fa-rocket"></i><span>Get Started</span>
              </button>
            </div>
          </div>
          <div className="flex-1">
            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 blur-3xl"></div>
              <div className="relative bg-white rounded-full p-4 shadow-2xl">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&h=500&fit=crop" alt="Teacher" className="w-full h-auto rounded-full object-cover" />
              </div>
              <div className="absolute top-4 -right-4 bg-white rounded-2xl p-3 shadow-xl card-hover">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center"><i className="fas fa-star text-yellow-500"></i></div>
                  <div><p className="text-sm font-bold text-gray-800">4.9/5 Rating</p><p className="text-xs text-gray-500">20,000+ Reviews</p></div>
                </div>
              </div>
              <div className="absolute bottom-4 -left-4 bg-white rounded-2xl p-3 shadow-xl card-hover">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center"><i className="fas fa-users text-blue-500"></i></div>
                  <div><p className="text-sm font-bold text-gray-800">50K+</p><p className="text-xs text-gray-500">Active Learners</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}