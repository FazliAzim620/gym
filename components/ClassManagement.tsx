'use client'

import { useState, useEffect } from 'react'
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon,
  CalendarIcon,
  ClockIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'

interface Class {
  id: number
  name: string
  instructor: string
  time: string
  duration: number
  capacity: number
  booked: number
  status: 'active' | 'inactive'
}

export default function ClassManagement() {
  const [classes, setClasses] = useState<Class[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingClass, setEditingClass] = useState<Class | null>(null)

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockClasses: Class[] = [
      {
        id: 1,
        name: 'Morning Yoga',
        instructor: 'Sarah Johnson',
        time: '07:00 AM',
        duration: 60,
        capacity: 20,
        booked: 15,
        status: 'active'
      },
      {
        id: 2,
        name: 'HIIT Training',
        instructor: 'Mike Chen',
        time: '06:00 PM',
        duration: 45,
        capacity: 15,
        booked: 12,
        status: 'active'
      },
      {
        id: 3,
        name: 'Pilates',
        instructor: 'Emma Rodriguez',
        time: '07:00 PM',
        duration: 50,
        capacity: 12,
        booked: 8,
        status: 'active'
      },
      {
        id: 4,
        name: 'Spin Class',
        instructor: 'David Thompson',
        time: '06:30 AM',
        duration: 45,
        capacity: 25,
        booked: 20,
        status: 'inactive'
      }
    ]
    
    setClasses(mockClasses)
    setLoading(false)
  }, [])

  const handleAddClass = () => {
    setShowAddForm(true)
  }

  const handleEditClass = (classItem: Class) => {
    setEditingClass(classItem)
  }

  const handleDeleteClass = (classId: number) => {
    if (confirm('Are you sure you want to delete this class?')) {
      setClasses(classes.filter(c => c.id !== classId))
    }
  }

  const getStatusColor = (status: string) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-gray-100 text-gray-800'
  }

  if (loading) {
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Class Management</h3>
          <button
            onClick={handleAddClass}
            className="btn-primary inline-flex items-center"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Add Class
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Class Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Instructor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Duration
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Capacity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {classes.map((classItem) => (
              <tr key={classItem.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{classItem.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{classItem.instructor}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-gray-900">
                    <ClockIcon className="h-4 w-4 mr-1 text-gray-400" />
                    {classItem.time}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{classItem.duration} min</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-gray-900">
                    <UserGroupIcon className="h-4 w-4 mr-1 text-gray-400" />
                    {classItem.booked}/{classItem.capacity}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(classItem.status)}`}>
                    {classItem.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditClass(classItem)}
                      className="text-primary-600 hover:text-primary-900"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteClass(classItem.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Class Form */}
      {(showAddForm || editingClass) && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingClass ? 'Edit Class' : 'Add New Class'}
              </h3>
              <form className="space-y-4">
                <div>
                  <label className="label">Class Name</label>
                  <input
                    type="text"
                    defaultValue={editingClass?.name || ''}
                    className="input-field"
                    placeholder="Enter class name"
                  />
                </div>
                <div>
                  <label className="label">Instructor</label>
                  <input
                    type="text"
                    defaultValue={editingClass?.instructor || ''}
                    className="input-field"
                    placeholder="Enter instructor name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Time</label>
                    <input
                      type="time"
                      defaultValue={editingClass?.time || ''}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label">Duration (min)</label>
                    <input
                      type="number"
                      defaultValue={editingClass?.duration || ''}
                      className="input-field"
                      placeholder="60"
                    />
                  </div>
                </div>
                <div>
                  <label className="label">Capacity</label>
                  <input
                    type="number"
                    defaultValue={editingClass?.capacity || ''}
                    className="input-field"
                    placeholder="20"
                  />
                </div>
                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddForm(false)
                      setEditingClass(null)
                    }}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary"
                  >
                    {editingClass ? 'Update Class' : 'Add Class'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
