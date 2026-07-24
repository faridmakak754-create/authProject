import React from 'react'

const StatCard = ({ icon: Icon, value, label, color = 'text-[#E50914]' }) => {
  return (
      <div className="bg-[#1a1a1a] rounded-xl p-4 md:p-5 text-center hover:bg-[#222] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-900/20 border border-white/5">
      <Icon className={`w-6 h-6 md:w-7 md:h-7 ${color} mx-auto mb-2`} />
      <p className="text-2xl md:text-3xl font-bold text-white">{value}</p>
      <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
    </div>
  )
}

export default StatCard