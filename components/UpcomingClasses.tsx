'use client'

import { useState, useEffect } from 'react'
import { ClockIcon, UserGroupIcon, CalendarIcon } from '@heroicons/react/24/outline'

interface Class {
  id: number
  name: string
  instructor: string
  time: string
  date: string
  duration: number
  capacity: number
  booked: number
  status: 'upcoming' | 'cancelled' | 'completed'
}

export default function UpcomingClasses() {
  const [classes, setClasses] = useState<Class[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockClasses: Class[] = [
      {
        id: 1,
        name: 'Morning Yoga',
        instructor: 'Sarah Johnson',
        time: '07:00 AM',
        date: '2024-01-16',
        duration: 60,
        capacity: 20,
        booked: 15,
        status: 'upcoming'
      },
      {
        id: 2,
        name: 'HIIT Training',
        instructor: 'Mike Chen',
        time: '06:00 PM',
        date: '2024-01-16',
        duration: 45,
        capacity: 15,
        booked: 12,
        status: 'upcoming'
      },
      {
        id: 3,
        name: 'Pilates',
        instructor: 'Emma Rodriguez',
        time: '07:00 PM',
        date: '2024-01-17',
        duration: 50,
        capacity: 12,
        booked: 8,
        status: 'upcoming'
      }
    ]
    
    setClasses(mockClasses)
    setLoading(false)
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      case 'completed':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-20 bg-gray-200 rounded"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Upcoming Classes</h3>
        <p className="mt-1 text-sm text-gray-500">Your scheduled fitness classes</p>
      </div>
      <div className="divide-y divide-gray-200">
        {classes.length > 0 ? (
          classes.map((classItem) => (
            <div key={classItem.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-medium text-gray-900">{classItem.name}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(classItem.status)}`}>
                      {classItem.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">with {classItem.instructor}</p>
                  
                  <div className="mt-3 flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      {formatDate(classItem.date)}
                    </div>
                    <div className="flex items-center">
                      <ClockIcon className="h-4 w-4 mr-1" />
                      {classItem.time} ({classItem.duration} min)
                    </div>
                    <div className="flex items-center">
                      <UserGroupIcon className="h-4 w-4 mr-1" />
                      {classItem.booked}/{classItem.capacity} booked
                    </div>
                  </div>
                </div>
                
                <div className="ml-6 flex-shrink-0">
                  <button className="btn-outline text-sm">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-6 text-center">
            <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No upcoming classes</h3>
            <p className="mt-1 text-sm text-gray-500">Book a class to get started with your fitness journey.</p>
            <div className="mt-6">
              <button className="btn-primary">
                Browse Classes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
