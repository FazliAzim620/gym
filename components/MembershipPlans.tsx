'use client'

import { useState, useEffect } from 'react'
import { CheckIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

interface MembershipPlan {
  id: number
  name: string
  type: string
  price: number
  duration_days: number
  description: string
  features: string
  is_active: boolean
}

export default function MembershipPlans() {
  const [plans, setPlans] = useState<MembershipPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In a real app, this would fetch from the API
    const mockPlans: MembershipPlan[] = [
      {
        id: 1,
        name: 'Basic',
        type: 'basic',
        price: 29.99,
        duration_days: 30,
        description: 'Perfect for beginners',
        features: '["Gym access", "Basic equipment", "Locker room access", "Free WiFi"]',
        is_active: true
      },
      {
        id: 2,
        name: 'Premium',
        type: 'premium',
        price: 49.99,
        duration_days: 30,
        description: 'Most popular choice',
        features: '["All Basic features", "Group classes", "Personal trainer consultation", "Sauna access", "Nutrition guidance"]',
        is_active: true
      },
      {
        id: 3,
        name: 'Student',
        type: 'student',
        price: 19.99,
        duration_days: 30,
        description: 'Special rate for students',
        features: '["Gym access", "Basic equipment", "Student ID required", "Limited group classes"]',
        is_active: true
      },
      {
        id: 4,
        name: 'VIP',
        type: 'vip',
        price: 99.99,
        duration_days: 30,
        description: 'Ultimate experience',
        features: '["All Premium features", "24/7 access", "Personal training sessions", "Nutrition planning", "Priority booking", "Guest passes"]',
        is_active: true
      }
    ]
    
    setPlans(mockPlans)
    setLoading(false)
  }, [])

  const getFeatures = (featuresJson: string) => {
    try {
      return JSON.parse(featuresJson)
    } catch {
      return []
    }
  }

  if (loading) {
    return (
      <div className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading membership plans...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-primary-600 tracking-wide uppercase">
            Membership Plans
          </h2>
          <p className="mt-2 text-3xl font-bold leading-8 tracking-tight text-gray-900 sm:text-4xl">
            Choose your perfect plan
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Flexible membership options designed to fit your lifestyle and fitness goals.
          </p>
        </div>

        <div className="mt-20 space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {plans.map((plan) => {
            const features = getFeatures(plan.features)
            const isPopular = plan.type === 'premium'
            
            return (
              <div
                key={plan.id}
                className={`relative p-8 bg-white rounded-2xl shadow-lg ring-1 ring-gray-200 ${
                  isPopular ? 'ring-2 ring-primary-500' : ''
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="inline-flex items-center px-4 py-1 rounded-full text-sm font-medium bg-primary-500 text-white">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                  <p className="mt-2 text-sm text-gray-500">{plan.description}</p>
                  <p className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-base font-medium text-gray-500">/month</span>
                  </p>
                </div>

                <ul className="mt-8 space-y-3">
                  {features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <CheckIcon className="flex-shrink-0 h-5 w-5 text-primary-500 mt-0.5" />
                      <span className="ml-3 text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href={`/register?plan=${plan.type}`}
                    className={`w-full inline-flex justify-center items-center px-6 py-3 border border-transparent rounded-lg text-base font-medium transition-colors duration-200 ${
                      isPopular
                        ? 'bg-primary-600 text-white hover:bg-primary-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    Choose {plan.name}
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            All plans include a 7-day free trial. Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  )
}
