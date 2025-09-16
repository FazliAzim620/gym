import { authAPI } from './api'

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

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  first_name: string
  last_name: string
  email: string
  phone?: string
  password: string
  role?: 'member'
}

export const login = async (credentials: LoginCredentials) => {
  try {
    const response = await authAPI.login(credentials.email, credentials.password)
    const { access_token } = response.data
    
    // Store token in localStorage
    localStorage.setItem('token', access_token)
    
    return response.data
  } catch (error) {
    console.error('Login error:', error)
    throw error
  }
}

export const register = async (userData: RegisterData) => {
  try {
    const response = await authAPI.register(userData)
    return response.data
  } catch (error) {
    console.error('Registration error:', error)
    throw error
  }
}

export const logout = () => {
  localStorage.removeItem('token')
  window.location.href = '/login'
}

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const token = localStorage.getItem('token')
    if (!token) {
      return null
    }

    const response = await authAPI.getMe()
    return response.data
  } catch (error) {
    console.error('Get current user error:', error)
    // If token is invalid, remove it
    localStorage.removeItem('token')
    return null
  }
}

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('token')
}

export const hasRole = (user: User | null, roles: string[]): boolean => {
  if (!user) return false
  return roles.includes(user.role)
}

export const isAdmin = (user: User | null): boolean => {
  return hasRole(user, ['admin'])
}

export const isManager = (user: User | null): boolean => {
  return hasRole(user, ['admin', 'manager'])
}

export const isStaff = (user: User | null): boolean => {
  return hasRole(user, ['admin', 'manager', 'staff'])
}

export const isMember = (user: User | null): boolean => {
  return hasRole(user, ['admin', 'manager', 'staff', 'member'])
}
