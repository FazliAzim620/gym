import { NextRequest, NextResponse } from 'next/server'
import { authAPI } from '@/lib/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { first_name, last_name, email, phone, password, role = 'member' } = body

    if (!first_name || !last_name || !email || !password) {
      return NextResponse.json(
        { error: 'Required fields are missing' },
        { status: 400 }
      )
    }

    const response = await authAPI.register({
      first_name,
      last_name,
      email,
      phone,
      password,
      role
    })
    
    return NextResponse.json(response.data)
  } catch (error: any) {
    console.error('Registration error:', error)
    
    if (error.response?.status === 400) {
      return NextResponse.json(
        { error: error.response.data.detail || 'Registration failed' },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    )
  }
}
