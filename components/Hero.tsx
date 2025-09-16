import Link from 'next/link'
import { ArrowRightIcon, PlayIcon } from '@heroicons/react/24/outline'

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-primary-600 to-primary-800">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:mx-auto md:max-w-2xl lg:col-span-6 lg:text-left">
            <h1>
              <span className="block text-base font-semibold text-primary-200 tracking-wide uppercase">
                Transform Your Body
              </span>
              <span className="mt-1 block text-4xl tracking-tight sm:text-5xl xl:text-6xl">
                <span className="block text-white">Achieve Your</span>
                <span className="block text-primary-200">Fitness Goals</span>
              </span>
            </h1>
            <p className="mt-3 text-base text-primary-100 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
              Join GymForce and experience world-class facilities, expert trainers, and a supportive community 
              that will help you reach your fitness potential.
            </p>
            <div className="mt-8 sm:mx-auto sm:max-w-lg sm:flex sm:justify-center lg:justify-start">
              <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex">
                <Link
                  href="/register"
                  className="btn-primary inline-flex items-center px-6 py-3 text-lg font-medium"
                >
                  Start Your Journey
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  href="/classes"
                  className="btn-outline inline-flex items-center px-6 py-3 text-lg font-medium bg-white text-primary-600 hover:bg-primary-50"
                >
                  <PlayIcon className="mr-2 h-5 w-5" />
                  View Classes
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-12 relative sm:mx-auto sm:max-w-lg lg:mt-0 lg:max-w-none lg:col-span-6">
            <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
              <div className="relative block w-full bg-white rounded-lg overflow-hidden">
                <img
                  className="w-full h-64 object-cover"
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Gym workout"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-lg font-semibold">State-of-the-Art Equipment</h3>
                  <p className="text-sm">Professional grade machines and free weights</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
