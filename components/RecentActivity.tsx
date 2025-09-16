'use client'

import { useState, useEffect } from 'react'
import { 
  ClockIcon, 
  CreditCardIcon, 
  CalendarIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'

interface Activity {
  id: number
  type: 'checkin' | 'payment' | 'booking' | 'cancellation'
  title: string
  description: string
  timestamp: string
  status: 'success' | 'pending' | 'failed'
}

export default function RecentActivity() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockActivities: Activity[] = [
      {
        id: 1,
        type: 'checkin',
        title: 'Gym Check-in',
        description: 'Checked in at 7:30 AM',
        timestamp: '2024-01-15T07:30:00Z',
        status: 'success'
      },
      {
        id: 2,
        type: 'payment',
        title: 'Membership Payment',
        description: 'Premium membership payment processed',
        timestamp: '2024-01-14T10:15:00Z',
        status: 'success'
      },
      {
        id: 3,
        type: 'booking',
        title: 'Class Booking',
        description: 'Booked HIIT Training for tomorrow',
        timestamp: '2024-01-14T18:45:00Z',
        status: 'success'
      },
      {
        id: 4,
        type: 'cancellation',
        title: 'Class Cancellation',
        description: 'Cancelled Morning Yoga class',
        timestamp: '2024-01-13T20:30:00Z',
        status: 'success'
      },
      {
        id: 5,
        type: 'checkin',
        title: 'Gym Check-in',
        description: 'Checked in at 6:00 PM',
        timestamp: '2024-01-13T18:00:00Z',
        status: 'success'
      }
    ]
    
    setActivities(mockActivities)
    setLoading(false)
  }, [])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'checkin':
        return ClockIcon
      case 'payment':
        return CreditCardIcon
      case 'booking':
        return CalendarIcon
      case 'cancellation':
        return XCircleIcon
      default:
        return CheckCircleIcon
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircleIcon className="h-4 w-4 text-green-500" />
      case 'pending':
        return <ClockIcon className="h-4 w-4 text-yellow-500" />
      case 'failed':
        return <XCircleIcon className="h-4 w-4 text-red-500" />
      default:
        return <CheckCircleIcon className="h-4 w-4 text-gray-500" />
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) {
      return 'Just now'
    } else if (diffInHours < 24) {
      return `${diffInHours} hours ago`
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays} days ago`
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-16 bg-gray-200 rounded"></div>
            <div className="h-16 bg-gray-200 rounded"></div>
            <div className="h-16 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
        <p className="mt-1 text-sm text-gray-500">Your latest gym activities and transactions</p>
      </div>
      <div className="divide-y divide-gray-200">
        {activities.length > 0 ? (
          activities.map((activity) => {
            const IconComponent = getActivityIcon(activity.type)
            return (
              <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-100">
                      <IconComponent className="h-4 w-4 text-gray-600" />
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium text-gray-900">{activity.title}</h4>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(activity.status)}
                        <span className="text-xs text-gray-500">{formatTimestamp(activity.timestamp)}</span>
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{activity.description}</p>
                  </div>
                </div>
              </div>
            )
          })
        ) : (
          <div className="p-6 text-center">
            <ClockIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No recent activity</h3>
            <p className="mt-1 text-sm text-gray-500">Your activities will appear here once you start using the gym.</p>
          </div>
        )}
      </div>
      
      {activities.length > 0 && (
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          <button className="text-sm text-primary-600 hover:text-primary-500 font-medium">
            View all activity
          </button>
        </div>
      )}
    </div>
  )
}
