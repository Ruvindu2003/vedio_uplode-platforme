import React from 'react'
import { motion } from 'framer-motion'

const StatCard = ({ title, value, icon: Icon, change, changeType = 'positive' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <p className={`text-sm mt-1 flex items-center ${
              changeType === 'positive' ? 'text-green-600' : 'text-red-600'
            }`}>
              {changeType === 'positive' ? '↗️' : '↘️'} {change}
            </p>
          )}
        </div>
        {Icon && (
          <div className="p-3 bg-red-50 rounded-lg">
            <Icon className="w-6 h-6 text-red-600" />
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default StatCard
