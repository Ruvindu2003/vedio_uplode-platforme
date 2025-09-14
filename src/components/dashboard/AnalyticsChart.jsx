import React from 'react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'
import Card from '../ui/Card'

const AnalyticsChart = ({ title, type = 'line' }) => {
  // Mock data for demonstration
  const data = [
    { name: 'Jan', value: 4000, subscribers: 240 },
    { name: 'Feb', value: 3000, subscribers: 280 },
    { name: 'Mar', value: 5000, subscribers: 320 },
    { name: 'Apr', value: 4500, subscribers: 380 },
    { name: 'May', value: 6000, subscribers: 420 },
    { name: 'Jun', value: 5500, subscribers: 450 },
    { name: 'Jul', value: 7000, subscribers: 520 }
  ]

  const renderChart = () => {
    if (type === 'area') {
      return (
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="name" stroke="#666" />
          <YAxis stroke="#666" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Area 
            type="monotone" 
            dataKey="subscribers" 
            stroke="#dc2626" 
            fill="url(#colorGradient)"
            strokeWidth={2}
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
            </linearGradient>
          </defs>
        </AreaChart>
      )
    }

    return (
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="name" stroke="#666" />
        <YAxis stroke="#666" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Line 
          type="monotone" 
          dataKey="value" 
          stroke="#dc2626" 
          strokeWidth={3}
          dot={{ fill: '#dc2626', strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, stroke: '#dc2626', strokeWidth: 2 }}
        />
      </LineChart>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </Card>
    </motion.div>
  )
}

export default AnalyticsChart
