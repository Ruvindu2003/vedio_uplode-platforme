import React from 'react'
import { motion } from 'framer-motion'

const Card = ({ children, className = '', hoverable = false, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hoverable ? { y: -2, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' } : {}}
      className={`
        bg-white rounded-xl shadow-sm border border-gray-200 p-6
        ${hoverable ? 'cursor-pointer transition-all duration-200' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card
