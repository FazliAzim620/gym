'use client'

import { useState } from 'react'
import { 
  CreditCardIcon, 
  CalendarIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'

interface MembershipInfoProps {
  user: {
    membershipType: string
    membershipEnd: string
  }
}

export default function MembershipInfo({ user }: MembershipInfoProps) {
  const [showPaymentForm, setShowPaymentForm] = useState(false)

  const daysUntilExpiry = Math.ceil((new Date(user.membershipEnd).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
  const isExpiringSoon = daysUntilExpiry <= 15
  const isExpired = daysUntilExpiry <= 0

  const getMembershipColor = () => {
    if (isExpired) return 'text-red-600'
    if (isExpiringSoon) return 'text-yellow-600'
    return 'text-green-600'
  }

  const getMembershipStatus = () => {
    if (isExpired) return 'Expired'
    if (isExpiringSoon) return 'Expiring Soon'
    return 'Active'
  }

  const getMembershipIcon = () => {
    if (isExpired) return ExclamationTriangleIcon
    if (isExpiringSoon) return ExclamationTriangleIcon
    return CheckCircleIcon
  }

  const StatusIcon = getMembershipIcon()

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Membership Status</h3>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <StatusIcon className={`h-5 w-5 ${getMembershipColor()}`} />
            <span className={`ml-2 text-sm font-medium ${getMembershipColor()}`}>
              {getMembershipStatus()}
            </span>
          </div>
          <span className="text-sm text-gray-500">{user.membershipType}</span>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Membership Type:</span>
            <span className="font-medium text-gray-900">{user.membershipType}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Expires:</span>
            <span className="font-medium text-gray-900">
              {new Date(user.membershipEnd).toLocaleDateString()}
            </span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Days Remaining:</span>
            <span className={`font-medium ${getMembershipColor()}`}>
              {isExpired ? 'Expired' : `${daysUntilExpiry} days`}
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Membership Progress</span>
            <span>{Math.max(0, 100 - (daysUntilExpiry / 30) * 100).toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${
                isExpired ? 'bg-red-500' : 
                isExpiringSoon ? 'bg-yellow-500' : 
                'bg-green-500'
              }`}
              style={{ 
                width: `${Math.max(0, Math.min(100, 100 - (daysUntilExpiry / 30) * 100))}%` 
              }}
            ></div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-6 space-y-3">
          {isExpired ? (
            <button 
              onClick={() => setShowPaymentForm(true)}
              className="w-full btn-primary"
            >
              Renew Membership
            </button>
          ) : isExpiringSoon ? (
            <button 
              onClick={() => setShowPaymentForm(true)}
              className="w-full btn-primary"
            >
              Renew Now
            </button>
          ) : (
            <button 
              onClick={() => setShowPaymentForm(true)}
              className="w-full btn-outline"
            >
              Manage Payment
            </button>
          )}
          
          <button className="w-full btn-secondary text-sm">
            View Billing History
          </button>
        </div>

        {/* Payment form (simplified) */}
        {showPaymentForm && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Payment Information</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Card Number</label>
                <input 
                  type="text" 
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Expiry</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">CVV</label>
                  <input 
                    type="text" 
                    placeholder="123"
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => setShowPaymentForm(false)}
                  className="flex-1 btn-secondary text-sm"
                >
                  Cancel
                </button>
                <button className="flex-1 btn-primary text-sm">
                  Process Payment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
