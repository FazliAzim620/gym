import {
  HeartIcon,
  ClockIcon,
  UserGroupIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
} from '@heroicons/react/24/outline'

const features = [
  {
    name: '24/7 Access',
    description: 'Work out anytime with our round-the-clock facility access. Your fitness journey never stops.',
    icon: ClockIcon,
  },
  {
    name: 'Expert Trainers',
    description: 'Get personalized guidance from certified fitness professionals who care about your success.',
    icon: UserGroupIcon,
  },
  {
    name: 'Modern Equipment',
    description: 'Train with the latest fitness equipment and technology for optimal results.',
    icon: ChartBarIcon,
  },
  {
    name: 'Group Classes',
    description: 'Join energizing group classes that make fitness fun and motivating.',
    icon: HeartIcon,
  },
  {
    name: 'Member App',
    description: 'Track your progress, book classes, and manage your membership with our mobile app.',
    icon: DevicePhoneMobileIcon,
  },
  {
    name: 'Safe Environment',
    description: 'Train with confidence in our clean, sanitized, and secure facility.',
    icon: ShieldCheckIcon,
  },
]

export default function Features() {
  return (
    <div className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base font-semibold text-primary-600 tracking-wide uppercase">
            Why Choose GymForce
          </h2>
          <p className="mt-2 text-3xl font-bold leading-8 tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to succeed
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            We provide all the tools, support, and motivation you need to achieve your fitness goals.
          </p>
        </div>

        <div className="mt-20">
          <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="relative">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                    {feature.name}
                  </p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
