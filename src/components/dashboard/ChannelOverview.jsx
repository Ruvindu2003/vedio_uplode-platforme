import React from 'react'
import { motion } from 'framer-motion'
import { Plus, Users, Play, TrendingUp } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'

const ChannelOverview = ({ channels }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Your Channels</h3>
          <Button size="sm" className="flex items-center space-x-1">
            <Plus className="w-4 h-4" />
            <span>Add Channel</span>
          </Button>
        </div>

        <div className="space-y-4">
          {channels?.map((channel, index) => (
            <motion.div
              key={channel.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-lg border border-red-200"
            >
              <div className="flex items-center space-x-3 mb-3">
                <img
                  src={channel.thumbnail_url || 'https://via.placeholder.com/40'}
                  alt={channel.title}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 truncate">
                    {channel.title}
                  </h4>
                  <p className="text-sm text-gray-600 truncate">
                    {channel.channel_id}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-1 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{(channel.subscriber_count || 0).toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-600">
                  <Play className="w-4 h-4" />
                  <span>{(channel.video_count || 0).toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-1 text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>+{Math.floor(Math.random() * 10)}%</span>
                </div>
                <div className="text-gray-600">
                  {(channel.total_views || 0).toLocaleString()} views
                </div>
              </div>
            </motion.div>
          ))}

          {!channels?.length && (
            <div className="text-center py-8 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="font-medium">No channels connected</p>
              <p className="text-sm mt-1 mb-4">Add your first YouTube channel to start tracking analytics</p>
              <Button size="sm" className="flex items-center space-x-1 mx-auto">
                <Plus className="w-4 h-4" />
                <span>Connect Channel</span>
              </Button>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  )
}

export default ChannelOverview
