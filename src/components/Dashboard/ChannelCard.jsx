import React from 'react'
import { motion } from 'framer-motion'
import { Users, Video, TrendingUp, MoreVertical } from 'lucide-react'

const ChannelCard = ({ channel }) => {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <img
            src={channel.thumbnail}
            alt={channel.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="ml-3">
            <h3 className="font-semibold text-gray-900">{channel.name}</h3>
            <p className="text-sm text-gray-500">Active</p>
          </div>
        </div>
        <button className="p-1 text-gray-400 hover:text-gray-600">
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Users className="h-4 w-4 text-blue-500 mr-1" />
            <span className="text-lg font-semibold text-gray-900">
              {channel.subscribers.toLocaleString()}
            </span>
          </div>
          <p className="text-xs text-gray-500">Subscribers</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Video className="h-4 w-4 text-purple-500 mr-1" />
            <span className="text-lg font-semibold text-gray-900">
              {channel.videos}
            </span>
          </div>
          <p className="text-xs text-gray-500">Videos</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center text-green-600">
          <TrendingUp className="h-4 w-4 mr-1" />
          <span className="text-sm font-medium">+12% this month</span>
        </div>
        <button className="text-red-500 hover:text-red-600 text-sm font-medium">
          View Details
        </button>
      </div>
    </motion.div>
  )
}

export default ChannelCard
