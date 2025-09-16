// User types
export interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  phone?: string
  role: 'admin' | 'manager' | 'staff' | 'member'
  is_active: boolean
  created_at: string
  updated_at?: string
}

// Member types
export interface Member {
  id: number
  user_id: number
  membership_type: 'basic' | 'premium' | 'student' | 'vip'
  membership_start: string
  membership_end: string
  emergency_contact_name?: string
  emergency_contact_phone?: string
  photo_url?: string
  is_frozen: boolean
  freeze_start?: string
  freeze_end?: string
  created_at: string
  updated_at?: string
  user: User
}

// Membership Plan types
export interface MembershipPlan {
  id: number
  name: string
  type: 'basic' | 'premium' | 'student' | 'vip'
  price: number
  duration_days: number
  description?: string
  features?: string
  is_active: boolean
  created_at: string
  updated_at?: string
}

// Payment types
export interface Payment {
  id: number
  member_id: number
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  payment_method?: string
  stripe_payment_intent_id?: string
  description?: string
  is_recurring: boolean
  due_date?: string
  paid_at?: string
  created_at: string
  updated_at?: string
}

// Class types
export interface FitnessClass {
  id: number
  name: string
  description?: string
  trainer_id: number
  max_capacity: number
  duration_minutes: number
  price: number
  is_active: boolean
  created_at: string
  updated_at?: string
}

export interface ClassSchedule {
  id: number
  fitness_class_id: number
  start_time: string
  end_time: string
  status: 'scheduled' | 'cancelled' | 'completed'
  created_at: string
  updated_at?: string
  fitness_class: FitnessClass
}

export interface ClassBooking {
  id: number
  member_id: number
  fitness_class_id: number
  schedule_id: number
  booking_date: string
  is_cancelled: boolean
  cancelled_at?: string
  created_at: string
  member: Member
  fitness_class: FitnessClass
  schedule: ClassSchedule
}

// Check-in types
export interface CheckIn {
  id: number
  member_id: number
  check_in_time: string
  check_out_time?: string
  created_at: string
  member: Member
}

// Staff types
export interface Staff {
  id: number
  user_id: number
  employee_id: string
  hire_date: string
  salary?: number
  commission_rate: number
  is_active: boolean
  created_at: string
  updated_at?: string
  user: User
}

// API Response types
export interface ApiResponse<T> {
  data: T
  message?: string
  status: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  size: number
  pages: number
}

// Form types
export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm {
  first_name: string
  last_name: string
  email: string
  phone?: string
  password: string
  confirmPassword: string
  membershipType: string
}

export interface MemberForm {
  first_name: string
  last_name: string
  email: string
  phone?: string
  membership_type: string
  emergency_contact_name?: string
  emergency_contact_phone?: string
}

export interface ClassForm {
  name: string
  description?: string
  trainer_id: number
  max_capacity: number
  duration_minutes: number
  price: number
}

export interface ScheduleForm {
  fitness_class_id: number
  start_time: string
  end_time: string
}

// Dashboard types
export interface DashboardStats {
  totalMembers: number
  monthlyRevenue: number
  activeClasses: number
  checkInsToday: number
  membershipGrowth: number
  revenueGrowth: number
}

export interface RecentActivity {
  id: number
  type: 'checkin' | 'payment' | 'booking' | 'cancellation'
  title: string
  description: string
  timestamp: string
  status: 'success' | 'pending' | 'failed'
}

// Report types
export interface MembershipGrowthReport {
  period: string
  monthly_growth: Array<{
    month: string
    new_members: number
  }>
}

export interface RevenueReport {
  period: string
  total_revenue: number
  daily_revenue: Array<{
    date: string
    revenue: number
    transactions: number
  }>
}

export interface AttendanceReport {
  period: string
  gym_attendance: Array<{
    date: string
    check_ins: number
  }>
  class_attendance: Array<{
    date: string
    bookings: number
  }>
}

export interface PeakHoursReport {
  period: string
  hourly_attendance: Array<{
    hour: number
    check_ins: number
  }>
}
