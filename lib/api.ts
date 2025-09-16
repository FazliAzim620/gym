import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/api/auth/login', { email, password }),

  register: (userData: any) =>
    api.post('/api/auth/register', userData),

  getMe: () =>
    api.get('/api/auth/me'),
}

// Members API
export const membersAPI = {
  getMembers: (params?: any) =>
    api.get('/api/members/', { params }),

  getMember: (id: number) =>
    api.get(`/api/members/${id}`),

  createMember: (memberData: any) =>
    api.post('/api/members/', memberData),

  updateMember: (id: number, memberData: any) =>
    api.put(`/api/members/${id}`, memberData),

  getMembershipPlans: () =>
    api.get('/api/members/plans/'),
}

// Classes API
export const classesAPI = {
  getClasses: (params?: any) =>
    api.get('/api/classes/', { params }),

  getClass: (id: number) =>
    api.get(`/api/classes/${id}`),

  createClass: (classData: any) =>
    api.post('/api/classes/', classData),

  updateClass: (id: number, classData: any) =>
    api.put(`/api/classes/${id}`, classData),

  getSchedules: (params?: any) =>
    api.get('/api/classes/schedules/', { params }),

  createSchedule: (scheduleData: any) =>
    api.post('/api/classes/schedules/', scheduleData),

  getBookings: (params?: any) =>
    api.get('/api/classes/bookings/', { params }),

  createBooking: (bookingData: any) =>
    api.post('/api/classes/bookings/', bookingData),

  cancelBooking: (id: number) =>
    api.put(`/api/classes/bookings/${id}/cancel`),
}

// Payments API
export const paymentsAPI = {
  getPayments: (params?: any) =>
    api.get('/api/payments/', { params }),

  getMemberPayments: (memberId: number) =>
    api.get(`/api/payments/member/${memberId}`),

  createPayment: (paymentData: any) =>
    api.post('/api/payments/', paymentData),

  createPaymentIntent: (amount: number, currency: string = 'usd', memberId?: number) =>
    api.post('/api/payments/stripe/create-payment-intent', {
      amount,
      currency,
      member_id: memberId
    }),
}

// Admin API
export const adminAPI = {
  getStaff: (params?: any) =>
    api.get('/api/admin/staff/', { params }),

  createStaff: (staffData: any) =>
    api.post('/api/admin/staff/', staffData),

  updateStaff: (id: number, staffData: any) =>
    api.put(`/api/admin/staff/${id}`, staffData),

  createCheckIn: (checkInData: any) =>
    api.post('/api/admin/check-in/', checkInData),

  getCheckIns: (params?: any) =>
    api.get('/api/admin/check-ins/', { params }),

  checkoutMember: (checkInId: number) =>
    api.put(`/api/admin/check-ins/${checkInId}/checkout`),
}

// Reports API
export const reportsAPI = {
  getMembershipGrowth: (startDate?: string, endDate?: string) =>
    api.get('/api/reports/membership-growth', {
      params: { start_date: startDate, end_date: endDate }
    }),

  getRevenue: (startDate?: string, endDate?: string) =>
    api.get('/api/reports/revenue', {
      params: { start_date: startDate, end_date: endDate }
    }),

  getAttendance: (startDate?: string, endDate?: string) =>
    api.get('/api/reports/attendance', {
      params: { start_date: startDate, end_date: endDate }
    }),

  getPeakHours: (startDate?: string, endDate?: string) =>
    api.get('/api/reports/peak-hours', {
      params: { start_date: startDate, end_date: endDate }
    }),

  exportCSV: (reportType: string, startDate?: string, endDate?: string) =>
    api.get('/api/reports/export/csv', {
      params: {
        report_type: reportType,
        start_date: startDate,
        end_date: endDate
      }
    }),
}

export default api
