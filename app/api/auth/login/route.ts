import { NextRequest, NextResponse } from 'next/server'
import { authAPI } from '@/lib/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    const response = await authAPI.login(email, password)
    
    return NextResponse.json(response.data)
  } catch (error: any) {
    console.error('Login error:', error)
    
    if (error.response?.status === 401) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }
    
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    )
  }
}
