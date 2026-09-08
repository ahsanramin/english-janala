import React from 'react'

export default function PricingSection() {
  const plans = [
    { name: 'Basic', price: '$9', desc: 'For casual learners', features: ['10 Lessons', 'Basic Vocabulary', 'Community Access'], popular: false },
    { name: 'Pro', price: '$19', desc: 'For serious learners', features: ['Unlimited Lessons', 'Advanced Vocabulary', 'Pronunciation Lab', 'Certificate'], popular: true },
    { name: 'Premium', price: '$49', desc: 'For professionals', features: ['Everything in Pro', '1-on-1 Tutoring', 'Offline Access', 'Priority Support'], popular: false },
  ]
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-dark dark:text-white">Choose Your <span className="gradient-text">Plan</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Flexible pricing plans to suit your learning needs and budget.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className={`bg-light dark:bg-gray-900 rounded-2xl p-8 card-hover border-2 ${plan.popular ? 'border-primary shadow-2xl relative' : 'border-gray-100 dark:border-gray-800'}`}>
              {plan.popular && <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-xs font-bold">POPULAR</div>}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2 text-dark dark:text-white">{plan.name}</h3>
                <div className="text-4xl font-bold mb-1 text-dark dark:text-white">{plan.price}<span className="text-sm text-gray-500 dark:text-gray-400 font-normal">/month</span></div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{plan.desc}</p>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center space-x-3">
                    <i className={`fas fa-check ${plan.popular ? 'text-yellow-400' : 'text-green-500'}`}></i>
                    <span className="text-sm text-dark dark:text-white">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 font-bold rounded-xl transition ${plan.popular ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-500' : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-white hover:bg-gray-300'}`}>Start {plan.name}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}