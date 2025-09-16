'use client'

import { useState, useEffect } from 'react'
import { CreditCardIcon, CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline'

interface Payment {
  id: number
  memberName: string
  amount: number
  type: string
  status: 'completed' | 'pending' | 'failed'
  date: string
  method: string
}

export default function RecentPayments() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockPayments: Payment[] = [
      {
        id: 1,
        memberName: 'John Doe',
        amount: 49.99,
        type: 'Monthly Premium',
        status: 'completed',
        date: '2024-01-15',
        method: 'Credit Card'
      },
      {
        id: 2,
        memberName: 'Jane Smith',
        amount: 29.99,
        type: 'Monthly Basic',
        status: 'completed',
        date: '2024-01-15',
        method: 'Bank Transfer'
      },
      {
        id: 3,
        memberName: 'Mike Johnson',
        amount: 19.99,
        type: 'Monthly Student',
        status: 'pending',
        date: '2024-01-14',
        method: 'Credit Card'
      },
      {
        id: 4,
        memberName: 'Sarah Wilson',
        amount: 99.99,
        type: 'Monthly VIP',
        status: 'completed',
        date: '2024-01-14',
        method: 'Credit Card'
      },
      {
        id: 5,
        memberName: 'David Brown',
        amount: 49.99,
        type: 'Monthly Premium',
        status: 'failed',
        date: '2024-01-13',
        method: 'Credit Card'
      }
    ]
    
    setPayments(mockPayments)
    setLoading(false)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-4 w-4 text-green-500" />
      case 'pending':
        return <ClockIcon className="h-4 w-4 text-yellow-500" />
      case 'failed':
        return <XCircleIcon className="h-4 w-4 text-red-500" />
      default:
        return <ClockIcon className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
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

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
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
        <h3 className="text-lg font-medium text-gray-900">Recent Payments</h3>
        <p className="mt-1 text-sm text-gray-500">Latest payment transactions and status</p>
      </div>
      
      <div className="divide-y divide-gray-200">
        {payments.map((payment) => (
          <div key={payment.id} className="p-6 hover:bg-gray-50 transition-colors duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <CreditCardIcon className="h-5 w-5 text-gray-500" />
                  </div>
                </div>
                <div className="ml-4">
                  <div className="flex items-center">
                    <h4 className="text-sm font-medium text-gray-900">{payment.memberName}</h4>
                    <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                      {payment.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{payment.type}</p>
                  <div className="mt-1 flex items-center text-xs text-gray-500">
                    <span>{payment.method}</span>
                    <span className="mx-1">•</span>
                    <span>{formatDate(payment.date)}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{formatAmount(payment.amount)}</p>
                <div className="flex items-center justify-end mt-1">
                  {getStatusIcon(payment.status)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <button className="text-sm text-primary-600 hover:text-primary-500 font-medium">
          View all payments
        </button>
      </div>
    </div>
  )
}
