import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Youtube, User, LogOut, Settings, BarChart3 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import Button from '../ui/Button'
import AuthModal from '../auth/AuthModal'

const Header = () => {
  const { user, signOut } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Youtube className="w-8 h-8 text-red-600" />
                <span className="text-xl font-bold text-gray-900">YouTube Analytics</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#dashboard" className="flex items-center space-x-1 text-gray-700 hover:text-red-600 transition-colors">
                <BarChart3 className="w-4 h-4" />
                <span>Dashboard</span>
              </a>
              <a href="#channels" className="text-gray-700 hover:text-red-600 transition-colors">
                Channels
              </a>
              <a href="#videos" className="text-gray-700 hover:text-red-600 transition-colors">
                Videos
              </a>
              <a href="#analytics" className="text-gray-700 hover:text-red-600 transition-colors">
                Analytics
              </a>
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 bg-gray-50 hover:bg-gray-100 rounded-full py-2 px-3 transition-colors"
                  >
                    <User className="w-5 h-5 text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">
                      {user.user_metadata?.full_name || user.email}
                    </span>
                  </button>

                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1"
                    >
                      <a href="#profile" className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-50">
                        <Settings className="w-4 h-4" />
                        <span>Settings</span>
                      </a>
                      <button
                        onClick={signOut}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-gray-700 hover:bg-gray-50 text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </motion.div>
                  )}
                </div>
              ) : (
                <Button onClick={() => setShowAuthModal(true)}>
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </>
  )
}

export default Header
