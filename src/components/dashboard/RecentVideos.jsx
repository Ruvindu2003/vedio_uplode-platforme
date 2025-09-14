import React from 'react'
import { motion } from 'framer-motion'
import { Play, Eye, ThumbsUp, MessageCircle, Calendar } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import Card from '../ui/Card'

const RecentVideos = ({ videos }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Videos</h3>
          <button className="text-red-600 hover:text-red-700 text-sm font-medium">
            View All
          </button>
        </div>

        <div className="space-y-4">
          {videos?.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-24 h-16 object-cover rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 rounded-lg opacity-0 hover:opacity-100 transition-opacity">
                  <Play className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 truncate">
                  {video.title}
                </h4>
                <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{video.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ThumbsUp className="w-3 h-3" />
                    <span>{video.likes.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-3 h-3" />
                    <span>{video.comments}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDistanceToNow(video.publishedAt, { addSuffix: true })}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {!videos?.length && (
            <div className="text-center py-8 text-gray-500">
              <Play className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No recent videos found</p>
              <p className="text-sm mt-1">Connect your YouTube channel to see your videos here</p>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  )
}

export default RecentVideos
