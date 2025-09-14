import React from 'react'
import { motion } from 'framer-motion'
import { Eye, ThumbsUp, MessageCircle, Calendar } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const VideoCard = ({ video }) => {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
          5:24
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {video.title}
        </h3>
        
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <Calendar className="h-4 w-4 mr-1" />
          <span>{formatDistanceToNow(new Date(video.publishedAt), { addSuffix: true })}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-gray-600">
              <Eye className="h-4 w-4 mr-1" />
              <span>{video.views.toLocaleString()}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <ThumbsUp className="h-4 w-4 mr-1" />
              <span>{video.likes.toLocaleString()}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <MessageCircle className="h-4 w-4 mr-1" />
              <span>{video.comments}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100">
          <button className="text-red-500 hover:text-red-600 text-sm font-medium">
            View Analytics
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default VideoCard
