import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Youtube, 
  TrendingUp, 
  Users, 
  Eye, 
  ThumbsUp, 
  MessageCircle,
  Clock,
  BarChart3,
  Settings,
  LogOut,
  Plus,
  Search,
  Filter,
  Calendar
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import ChannelCard from './ChannelCard'
import VideoCard from './VideoCard'
import AnalyticsChart from './AnalyticsChart'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const { user, profile, signOut } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [channels, setChannels] = useState([])
  const [videos, setVideos] = useState([])
  const [analytics, setAnalytics] = useState({
    totalViews: 0,
    totalSubscribers: 0,
    totalVideos: 0,
    totalWatchTime: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      // Simulate API calls - replace with actual Supabase queries
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data for demonstration
      setChannels([
        {
          id: 1,
          name: 'Tech Reviews',
          subscribers: 125000,
          videos: 45,
          thumbnail: 'https://picsum.photos/64/64?random=1'
        },
        {
          id: 2,
          name: 'Gaming Channel',
          subscribers: 89000,
          videos: 32,
          thumbnail: 'https://picsum.photos/64/64?random=2'
        }
      ])

      setVideos([
        {
          id: 1,
          title: 'Latest iPhone Review - Is it worth it?',
          views: 45000,
          likes: 1200,
          comments: 89,
          publishedAt: '2025-01-28',
          thumbnail: 'https://picsum.photos/300/200?random=3'
        },
        {
          id: 2,
          title: 'Best Gaming Setup 2025',
          views: 32000,
          likes: 890,
          comments: 67,
          publishedAt: '2025-01-26',
          thumbnail: 'https://picsum.photos/300/200?random=4'
        }
      ])

      setAnalytics({
        totalViews: 1250000,
        totalSubscribers: 214000,
        totalVideos: 77,
        totalWatchTime: 890000
      })
    } catch (error) {
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ icon: Icon, title, value, change, color = 'blue' }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-${color}-50`}>
          <Icon className={`h-6 w-6 text-${color}-600`} />
        </div>
      </div>
    </motion.div>
  )

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'channels', label: 'Channels', icon: Youtube },
    { id: 'videos', label: 'Videos', icon: Eye },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center">
                <Youtube className="h-8 w-8 text-red-500" />
                <h1 className="ml-2 text-xl font-bold text-gray-900">YouTube Analytics</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Settings className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{profile?.full_name || 'User'}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <button
                  onClick={signOut}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-red-100 text-red-700'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon={Eye}
                title="Total Views"
                value={analytics.totalViews.toLocaleString()}
                change={12.5}
                color="blue"
              />
              <StatCard
                icon={Users}
                title="Subscribers"
                value={analytics.totalSubscribers.toLocaleString()}
                change={8.2}
                color="green"
              />
              <StatCard
                icon={Youtube}
                title="Total Videos"
                value={analytics.totalVideos}
                change={5.1}
                color="purple"
              />
              <StatCard
                icon={Clock}
                title="Watch Time (hrs)"
                value={(analytics.totalWatchTime / 60).toLocaleString()}
                change={15.3}
                color="orange"
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AnalyticsChart
                title="Views Over Time"
                type="views"
              />
              <AnalyticsChart
                title="Subscriber Growth"
                type="subscribers"
              />
            </div>

            {/* Recent Videos */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Recent Videos</h3>
                <button className="text-red-500 hover:text-red-600 font-medium">
                  View All
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {videos.slice(0, 4).map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Channels Tab */}
        {activeTab === 'channels' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Your Channels</h2>
              <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                Add Channel
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {channels.map((channel) => (
                <ChannelCard key={channel.id} channel={channel} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Videos Tab */}
        {activeTab === 'videos' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">All Videos</h2>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search videos..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Filter className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Detailed Analytics</h2>
              <div className="flex items-center space-x-3">
                <button className="flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Calendar className="h-4 w-4 mr-2" />
                  Last 30 days
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AnalyticsChart
                title="Revenue Analytics"
                type="revenue"
              />
              <AnalyticsChart
                title="Engagement Metrics"
                type="engagement"
              />
              <AnalyticsChart
                title="Traffic Sources"
                type="traffic"
              />
              <AnalyticsChart
                title="Audience Demographics"
                type="demographics"
              />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
