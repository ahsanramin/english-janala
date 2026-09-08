import React from 'react'

export default function Toast({ toasts }) {
  const getColor = (type) => { switch (type) { case 'success': return 'bg-green-500'; case 'error': return 'bg-red-500'; case 'info': return 'bg-blue-500'; default: return 'bg-gray-500'; } }
  const getIcon = (type) => { switch (type) { case 'success': return 'fa-check-circle'; case 'error': return 'fa-exclamation-circle'; case 'info': return 'fa-info-circle'; default: return 'fa-info-circle'; } }
  return (
    <div className="fixed top-20 right-4 z-[110] space-y-3">
      {toasts.map((toast) => (
        <div key={toast.id} className={`${getColor(toast.type)} text-white px-5 py-3 rounded-lg shadow-lg animate-fade-up flex items-center space-x-3`}>
          <i className={`fas ${getIcon(toast.type)}`}></i><span className="font-medium text-sm">{toast.message}</span>
        </div>
      ))}
    </div>
  )
}