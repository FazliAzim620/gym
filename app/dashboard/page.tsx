'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  CalendarIcon, 
  ClockIcon, 
  CreditCardIcon, 
  UserIcon,
  ChartBarIcon,
  BellIcon
} from '@heroicons/react/24/outline'
import DashboardHeader from '@/components/DashboardHeader'
import QuickStats from '@/components/QuickStats'
import UpcomingClasses from '@/components/UpcomingClasses'
import RecentActivity from '@/components/RecentActivity'
import MembershipInfo from '@/components/MembershipInfo'

export default function DashboardPage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // In a real app, this would check authentication and fetch user data
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token')
        if (!token) {
          router.push('/login')
          return
        }

        // Mock user data
        setUser({
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          membershipType: 'Premium',
          membershipEnd: '2024-02-15',
          checkInsThisMonth: 12,
          classesBooked: 3
        })
      } catch (error) {
        console.error('Auth check failed:', error)
        router.push('/login')
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={user} />
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user.name.split(' ')[0]}!
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Here's what's happening with your fitness journey today.
            </p>
          </div>

          {/* Quick Stats */}
          <QuickStats user={user} />

          {/* Main Content Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left Column - 2/3 width */}
            <div className="lg:col-span-2 space-y-6">
              <UpcomingClasses />
              <RecentActivity />
            </div>

            {/* Right Column - 1/3 width */}
            <div className="space-y-6">
              <MembershipInfo user={user} />
              
              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    Book a Class
                  </button>
                  <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                    <UserIcon className="h-4 w-4 mr-2" />
                    Book Personal Training
                  </button>
                  <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                    <ChartBarIcon className="h-4 w-4 mr-2" />
                    View Progress
                  </button>
                </div>
              </div>

              {/* Notifications */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Notifications</h3>
                  <BellIcon className="h-5 w-5 text-gray-400" />
                </div>
                <div className="space-y-3">
                  <div className="text-sm">
                    <p className="text-gray-900">Your membership expires in 15 days</p>
                    <p className="text-gray-500">Consider renewing to avoid interruption</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-900">New HIIT class added</p>
                    <p className="text-gray-500">Tuesdays at 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
