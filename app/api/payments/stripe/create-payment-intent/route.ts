import { NextRequest, NextResponse } from 'next/server'
import { paymentsAPI } from '@/lib/api'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, currency = 'usd', member_id } = body

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Valid amount is required' },
        { status: 400 }
      )
    }

    const response = await paymentsAPI.createPaymentIntent(amount, currency, member_id)
    
    return NextResponse.json(response.data)
  } catch (error: any) {
    console.error('Payment intent creation error:', error)
    
    return NextResponse.json(
      { error: 'Failed to create payment intent' },
      { status: 500 }
    )
  }
}
