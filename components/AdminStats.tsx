'use client'

import { useState, useEffect } from 'react'
import { 
  UsersIcon, 
  CurrencyDollarIcon, 
  CalendarIcon,
  ChartBarIcon,
  TrendingUpIcon,
  TrendingDownIcon
} from '@heroicons/react/24/outline'

interface Stat {
  name: string
  value: string
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
  icon: any
}

export default function AdminStats() {
  const [stats, setStats] = useState<Stat[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockStats: Stat[] = [
      {
        name: 'Total Members',
        value: '1,234',
        change: '+12%',
        changeType: 'positive',
        icon: UsersIcon
      },
      {
        name: 'Monthly Revenue',
        value: '$45,678',
        change: '+8.2%',
        changeType: 'positive',
        icon: CurrencyDollarIcon
      },
      {
        name: 'Active Classes',
        value: '24',
        change: '+2',
        changeType: 'positive',
        icon: CalendarIcon
      },
      {
        name: 'Check-ins Today',
        value: '156',
        change: '-5%',
        changeType: 'negative',
        icon: ChartBarIcon
      }
    ]
    
    setStats(mockStats)
    setLoading(false)
  }, [])

  const getChangeIcon = (changeType: string) => {
    switch (changeType) {
      case 'positive':
        return <TrendingUpIcon className="h-4 w-4 text-green-500" />
      case 'negative':
        return <TrendingDownIcon className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case 'positive':
        return 'text-green-600'
      case 'negative':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4 mt-2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className="h-6 w-6 text-gray-400" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {stat.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${getChangeColor(stat.changeType)}`}>
                      {getChangeIcon(stat.changeType)}
                      <span className="ml-1">{stat.change}</span>
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
