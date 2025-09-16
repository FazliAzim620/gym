import { 
  CalendarIcon, 
  ClockIcon, 
  CreditCardIcon, 
  ChartBarIcon 
} from '@heroicons/react/24/outline'

interface QuickStatsProps {
  user: {
    checkInsThisMonth: number
    classesBooked: number
    membershipType: string
    membershipEnd: string
  }
}

export default function QuickStats({ user }: QuickStatsProps) {
  const stats = [
    {
      name: 'Check-ins This Month',
      value: user.checkInsThisMonth,
      icon: ClockIcon,
      change: '+12%',
      changeType: 'positive' as const,
    },
    {
      name: 'Classes Booked',
      value: user.classesBooked,
      icon: CalendarIcon,
      change: '+2',
      changeType: 'positive' as const,
    },
    {
      name: 'Membership Type',
      value: user.membershipType,
      icon: CreditCardIcon,
      change: 'Active',
      changeType: 'neutral' as const,
    },
    {
      name: 'Days Until Renewal',
      value: Math.ceil((new Date(user.membershipEnd).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)),
      icon: ChartBarIcon,
      change: 'Days left',
      changeType: 'neutral' as const,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <item.icon className="h-6 w-6 text-gray-400" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {item.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {typeof item.value === 'number' ? item.value : item.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      item.changeType === 'positive' 
                        ? 'text-green-600' 
                        : item.changeType === 'negative' 
                        ? 'text-red-600' 
                        : 'text-gray-500'
                    }`}>
                      {item.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
