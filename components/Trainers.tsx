'use client'

import { useState, useEffect } from 'react'
import { StarIcon } from '@heroicons/react/24/solid'

interface Trainer {
  id: number
  name: string
  specialty: string
  experience: number
  rating: number
  bio: string
  image: string
  certifications: string[]
}

export default function Trainers() {
  const [trainers, setTrainers] = useState<Trainer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockTrainers: Trainer[] = [
      {
        id: 1,
        name: 'Sarah Johnson',
        specialty: 'Strength Training',
        experience: 8,
        rating: 4.9,
        bio: 'Certified personal trainer with 8 years of experience helping clients achieve their strength goals.',
        image: 'https://images.unsplash.com/photo-1594824388855-8883c1544b0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        certifications: ['NASM-CPT', 'CSCS', 'Precision Nutrition']
      },
      {
        id: 2,
        name: 'Mike Chen',
        specialty: 'HIIT & Cardio',
        experience: 6,
        rating: 4.8,
        bio: 'HIIT specialist passionate about high-intensity workouts and helping clients burn fat effectively.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        certifications: ['ACSM-CPT', 'HIIT Certified', 'TRX Suspension Training']
      },
      {
        id: 3,
        name: 'Emma Rodriguez',
        specialty: 'Yoga & Pilates',
        experience: 10,
        rating: 4.9,
        bio: 'Yoga and Pilates instructor with a focus on mindfulness, flexibility, and core strength.',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        certifications: ['RYT-500', 'Pilates Certified', 'Yin Yoga Specialist']
      },
      {
        id: 4,
        name: 'David Thompson',
        specialty: 'Bodybuilding',
        experience: 12,
        rating: 4.7,
        bio: 'Competitive bodybuilder and coach with extensive experience in muscle building and contest prep.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        certifications: ['IFBB Pro', 'NASM-CPT', 'Sports Nutrition']
      }
    ]
    
    setTrainers(mockTrainers)
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading trainers...</p>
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
            Our Trainers
          </h2>
          <p className="mt-2 text-3xl font-bold leading-8 tracking-tight text-gray-900 sm:text-4xl">
            Meet the experts
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Our certified trainers are here to guide you on your fitness journey with personalized attention and expertise.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer) => (
            <div key={trainer.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-200">
              <div className="aspect-w-3 aspect-h-4">
                <img
                  className="w-full h-64 object-cover"
                  src={trainer.image}
                  alt={trainer.name}
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">{trainer.name}</h3>
                  <div className="flex items-center">
                    <StarIcon className="h-4 w-4 text-yellow-400" />
                    <span className="ml-1 text-sm text-gray-600">{trainer.rating}</span>
                  </div>
                </div>
                <p className="mt-1 text-sm font-medium text-primary-600">{trainer.specialty}</p>
                <p className="mt-2 text-sm text-gray-500">{trainer.experience} years experience</p>
                <p className="mt-3 text-sm text-gray-600">{trainer.bio}</p>
                
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Certifications:</h4>
                  <div className="flex flex-wrap gap-1">
                    {trainer.certifications.map((cert, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <button className="w-full btn-outline text-sm">
                    Book Session
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
