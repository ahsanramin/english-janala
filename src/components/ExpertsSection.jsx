import React from 'react'

export default function ExpertsSection() {
  const experts = [
    { img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop', name: 'Sarah Johnson', role: 'IELTS Expert', rating: '★★★★★', reviews: '1200' },
    { img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop', name: 'Michael Chen', role: 'Business English', rating: '★★★★★', reviews: '850' },
    { img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop', name: 'Emily Davis', role: 'Conversation Coach', rating: '★★★★★', reviews: '950' },
    { img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=150&h=150&fit=crop', name: 'David Wilson', role: 'Academic English', rating: '★★★★★', reviews: '780' },
  ]
  return (
    <section className="py-20 bg-gradient-to-br from-primary to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Meet Our <span className="text-yellow-400">Top Experts</span></h2>
          <p className="text-white/80 max-w-2xl mx-auto">Learn from certified instructors with years of teaching experience.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {experts.map((expert, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center card-hover">
              <img src={expert.img} alt={expert.name} className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-yellow-400 object-cover" />
              <h3 className="font-bold text-lg">{expert.name}</h3>
              <p className="text-sm text-white/70">{expert.role}</p>
              <div className="flex justify-center space-x-2 mt-3">
                <span className="text-yellow-400 text-sm">{expert.rating}</span>
                <span className="text-sm text-white/70">({expert.reviews} reviews)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}