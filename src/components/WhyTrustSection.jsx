import React from 'react'

export default function WhyTrustSection() {
  const features = [
    { icon: 'fa-check-circle', color: 'text-green-500', bg: 'bg-green-100', title: 'Quality Content', desc: 'Courses crafted by industry experts with real-world experience.' },
    { icon: 'fa-users', color: 'text-blue-500', bg: 'bg-blue-100', title: 'Community Support', desc: 'Join a community of 50,000+ active learners worldwide.' },
    { icon: 'fa-medal', color: 'text-purple-500', bg: 'bg-purple-100', title: 'Certified Courses', desc: 'Get recognized certificates upon completing each course.' },
  ]
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-6 text-dark dark:text-white">Why Clients <span className="gradient-text">Trust Us</span></h2>
            <div className="space-y-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className={`w-12 h-12 ${feature.bg} dark:bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <i className={`fas ${feature.icon} ${feature.color} text-2xl`}></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-dark dark:text-white">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <div className="bg-light dark:bg-gray-900 rounded-2xl p-8 card-pattern border border-gray-100 dark:border-gray-800">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">💯</div>
                <h3 className="text-2xl font-bold text-dark dark:text-white">98% Success Rate</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Our students consistently achieve their goals</p>
              </div>
              <div className="space-y-4">
                <div className="bg-white dark:bg-gray-950 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2"><span className="font-medium text-sm text-dark dark:text-white">Course Completion</span><span className="text-primary font-bold text-sm">92%</span></div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2"><div className="bg-primary rounded-full h-2" style={{ width: '92%' }}></div></div>
                </div>
                <div className="bg-white dark:bg-gray-950 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2"><span className="font-medium text-sm text-dark dark:text-white">User Satisfaction</span><span className="text-green-500 font-bold text-sm">96%</span></div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2"><div className="bg-green-500 rounded-full h-2" style={{ width: '96%' }}></div></div>
                </div>
                <div className="bg-white dark:bg-gray-950 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2"><span className="font-medium text-sm text-dark dark:text-white">Retention Rate</span><span className="text-yellow-500 font-bold text-sm">88%</span></div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2"><div className="bg-yellow-500 rounded-full h-2" style={{ width: '88%' }}></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}