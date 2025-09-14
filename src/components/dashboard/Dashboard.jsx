import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Users, 
  Play, 
  Clock, 
  Eye,
  ThumbsUp,
  MessageCircle,
  Share2
} from 'lucide-react'
import { supabase } from '../../config/supabase'
import { useAuth } from '../../contexts/AuthContext'
import StatCard from '../ui/StatCard'
import Card from '../ui/Card'
import LoadingSpinner from '../ui/LoadingSpinner'
import AnalyticsChart from './AnalyticsChart'
import RecentVideos from './RecentVideos'
import ChannelOverview from './ChannelOverview'

const Dashboard = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalViews: 0,
    totalSubscribers: 0,
    totalVideos: 0,
    totalWatchTime: 0
  })
  const [channels, setChannels] = useState([])
  const [recentVideos, setRecentVideos] = useState([])

  useEffect(() => {
    if (user) {
      loadDashboardData()
    }
  }, [user])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      
      // Load channels
      const { data: channelsData } = await supabase
        .from('youtube_channels')
        .select('*')
        .eq('user_id', user.id)

      setChannels(channelsData || [])

      // Calculate total stats from channels
      const totalStats = channelsData?.reduce((acc, channel) => ({
        totalViews: acc.totalViews + (channel.total_views || 0),
        totalSubscribers: acc.totalSubscribers + (channel.subscriber_count || 0),
        totalVideos: acc.totalVideos + (channel.video_count || 0),
        totalWatchTime: acc.totalWatchTime + (channel.total_watch_time_hours || 0)
      }), { totalViews: 0, totalSubscribers: 0, totalVideos: 0, totalWatchTime: 0 })

      setStats(totalStats || stats)

      // Load recent videos (mock data for now)
      setRecentVideos([
        {
          id: '1',
          title: 'How to Build a React App in 2025',
          thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
          views: 12500,
          likes: 890,
          comments: 134,
          publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
        },
        {
          id: '2',
          title: 'Advanced JavaScript Concepts',
          thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
          views: 8750,
          likes: 654,
          comments: 89,
          publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
        }
      ])

    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.user_metadata?.full_name || 'Creator'}! 👋
          </h1>
          <p className="text-gray-600 mt-2">
            Here's how your YouTube channels are performing today.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Views"
            value={stats.totalViews.toLocaleString()}
            icon={Eye}
            change="+12.5%"
            changeType="positive"
          />
          <StatCard
            title="Subscribers"
            value={stats.totalSubscribers.toLocaleString()}
            icon={Users}
            change="+8.3%"
            changeType="positive"
          />
          <StatCard
            title="Videos"
            value={stats.totalVideos.toLocaleString()}
            icon={Play}
            change="+2"
            changeType="positive"
          />
          <StatCard
            title="Watch Time (hrs)"
            value={stats.totalWatchTime.toLocaleString()}
            icon={Clock}
            change="+15.7%"
            changeType="positive"
          />
        </div>

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <AnalyticsChart 
            title="Views Over Time"
            type="line"
          />
          <AnalyticsChart 
            title="Subscriber Growth"
            type="area"
          />
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentVideos videos={recentVideos} />
          </div>
          <div>
            <ChannelOverview channels={channels} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
