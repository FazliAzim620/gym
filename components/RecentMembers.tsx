'use client'

import { useState, useEffect } from 'react'
import { UserIcon, CalendarIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

interface Member {
  id: number
  name: string
  email: string
  membershipType: string
  joinDate: string
  status: 'active' | 'inactive' | 'expired'
  lastCheckIn: string
}

export default function RecentMembers() {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockMembers: Member[] = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        membershipType: 'Premium',
        joinDate: '2024-01-01',
        status: 'active',
        lastCheckIn: '2024-01-15'
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        membershipType: 'Basic',
        joinDate: '2024-01-05',
        status: 'active',
        lastCheckIn: '2024-01-14'
      },
      {
        id: 3,
        name: 'Mike Johnson',
        email: 'mike@example.com',
        membershipType: 'Student',
        joinDate: '2024-01-10',
        status: 'active',
        lastCheckIn: '2024-01-13'
      },
      {
        id: 4,
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        membershipType: 'VIP',
        joinDate: '2024-01-12',
        status: 'active',
        lastCheckIn: '2024-01-15'
      },
      {
        id: 5,
        name: 'David Brown',
        email: 'david@example.com',
        membershipType: 'Premium',
        joinDate: '2023-12-15',
        status: 'expired',
        lastCheckIn: '2024-01-01'
      }
    ]
    
    setMembers(mockMembers)
    setLoading(false)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-yellow-100 text-yellow-800'
      case 'expired':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="animate-pulse h-6 bg-gray-200 rounded w-1/3"></div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-16 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Recent Members</h3>
        <p className="mt-1 text-sm text-gray-500">Latest member registrations and activity</p>
      </div>
      
      <div className="divide-y divide-gray-200">
        {members.map((member) => (
          <div key={member.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <UserIcon className="h-5 w-5 text-gray-500" />
                  </div>
                </div>
                <div className="ml-4">
                  <div className="flex items-center">
                    <h4 className="text-sm font-medium text-gray-900">{member.name}</h4>
                    <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                      {member.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{member.email}</p>
                  <div className="mt-1 flex items-center text-xs text-gray-500">
                    <CalendarIcon className="h-3 w-3 mr-1" />
                    Joined {formatDate(member.joinDate)}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{member.membershipType}</p>
                <p className="text-xs text-gray-500">
                  Last check-in: {formatDate(member.lastCheckIn)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <button className="text-sm text-primary-600 hover:text-primary-500 font-medium">
          View all members
        </button>
      </div>
    </div>
  )
}
