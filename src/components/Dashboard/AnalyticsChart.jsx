import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

const AnalyticsChart = ({ title, type }) => {
  // Mock data for different chart types
  const getChartData = () => {
    switch (type) {
      case 'views':
        return [
          { name: 'Jan', value: 45000 },
          { name: 'Feb', value: 52000 },
          { name: 'Mar', value: 48000 },
          { name: 'Apr', value: 61000 },
          { name: 'May', value: 55000 },
          { name: 'Jun', value: 67000 }
        ]
      case 'subscribers':
        return [
          { name: 'Jan', value: 1200 },
          { name: 'Feb', value: 1800 },
          { name: 'Mar', value: 1400 },
          { name: 'Apr', value: 2200 },
          { name: 'May', value: 1900 },
          { name: 'Jun', value: 2800 }
        ]
      case 'revenue':
        return [
          { name: 'Jan', value: 2400 },
          { name: 'Feb', value: 2800 },
          { name: 'Mar', value: 2200 },
          { name: 'Apr', value: 3200 },
          { name: 'May', value: 2900 },
          { name: 'Jun', value: 3600 }
        ]
      case 'engagement':
        return [
          { name: 'Likes', value: 8500 },
          { name: 'Comments', value: 1200 },
          { name: 'Shares', value: 800 },
          { name: 'Saves', value: 600 }
        ]
      case 'traffic':
        return [
          { name: 'YouTube Search', value: 45, color: '#FF0000' },
          { name: 'External', value: 25, color: '#FF6B6B' },
          { name: 'Suggested Videos', value: 20, color: '#FFE66D' },
          { name: 'Direct', value: 10, color: '#4ECDC4' }
        ]
      case 'demographics':
        return [
          { name: '18-24', value: 25, color: '#FF6B6B' },
          { name: '25-34', value: 35, color: '#4ECDC4' },
          { name: '35-44', value: 20, color: '#45B7D1' },
          { name: '45-54', value: 15, color: '#96CEB4' },
          { name: '55+', value: 5, color: '#FFEAA7' }
        ]
      default:
        return []
    }
  }

  const data = getChartData()

  const renderChart = () => {
    switch (type) {
      case 'views':
      case 'subscribers':
      case 'revenue':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#EF4444" 
                strokeWidth={2}
                dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )
      
      case 'engagement':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Bar dataKey="value" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )
      
      case 'traffic':
      case 'demographics':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )
      
      default:
        return <div className="h-64 flex items-center justify-center text-gray-500">No data available</div>
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      {renderChart()}
    </div>
  )
}

export default AnalyticsChart
