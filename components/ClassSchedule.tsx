'use client'

import { useState, useEffect } from 'react'
import { ClockIcon, UserGroupIcon } from '@heroicons/react/24/outline'

interface ClassSchedule {
  id: number
  fitness_class: {
    id: number
    name: string
    description: string
    max_capacity: number
    duration_minutes: number
    price: number
  }
  start_time: string
  end_time: string
  status: string
}

export default function ClassSchedule() {
  const [classes, setClasses] = useState<ClassSchedule[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDay, setSelectedDay] = useState('today')

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockClasses: ClassSchedule[] = [
      {
        id: 1,
        fitness_class: {
          id: 1,
          name: 'Morning Yoga',
          description: 'Start your day with gentle yoga',
          max_capacity: 20,
          duration_minutes: 60,
          price: 0
        },
        start_time: '2024-01-15T07:00:00Z',
        end_time: '2024-01-15T08:00:00Z',
        status: 'scheduled'
      },
      {
        id: 2,
        fitness_class: {
          id: 2,
          name: 'HIIT Training',
          description: 'High-intensity interval training',
          max_capacity: 15,
          duration_minutes: 45,
          price: 0
        },
        start_time: '2024-01-15T18:00:00Z',
        end_time: '2024-01-15T18:45:00Z',
        status: 'scheduled'
      },
      {
        id: 3,
        fitness_class: {
          id: 3,
          name: 'Pilates',
          description: 'Core strengthening and flexibility',
          max_capacity: 12,
          duration_minutes: 50,
          price: 0
        },
        start_time: '2024-01-15T19:00:00Z',
        end_time: '2024-01-15T19:50:00Z',
        status: 'scheduled'
      },
      {
        id: 4,
        fitness_class: {
          id: 4,
          name: 'Spin Class',
          description: 'High-energy cycling workout',
          max_capacity: 25,
          duration_minutes: 45,
          price: 0
        },
        start_time: '2024-01-16T06:30:00Z',
        end_time: '2024-01-16T07:15:00Z',
        status: 'scheduled'
      }
    ]
    
    setClasses(mockClasses)
    setLoading(false)
  }, [])

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const getDayOfWeek = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { weekday: 'long' })
  }

  const groupedClasses = classes.reduce((acc, classItem) => {
    const day = getDayOfWeek(classItem.start_time)
    if (!acc[day]) {
      acc[day] = []
    }
    acc[day].push(classItem)
    return acc
  }, {} as Record<string, ClassSchedule[]>)

  if (loading) {
    return (
      <div className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading class schedule...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-primary-600 tracking-wide uppercase">
            Class Schedule
          </h2>
          <p className="mt-2 text-3xl font-bold leading-8 tracking-tight text-gray-900 sm:text-4xl">
            Join our fitness classes
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Professional instructors lead classes designed for all fitness levels.
          </p>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {Object.keys(groupedClasses).map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  selectedDay === day
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {groupedClasses[selectedDay]?.map((classItem) => (
              <div key={classItem.id} className="card hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {classItem.fitness_class.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      {classItem.fitness_class.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {classItem.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <ClockIcon className="h-4 w-4 mr-2" />
                    {formatTime(classItem.start_time)} - {formatTime(classItem.end_time)}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <UserGroupIcon className="h-4 w-4 mr-2" />
                    Max {classItem.fitness_class.max_capacity} participants
                  </div>
                </div>

                <div className="mt-6">
                  <button className="w-full btn-primary">
                    Book Class
                  </button>
                </div>
              </div>
            )) || (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500">No classes scheduled for {selectedDay}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
