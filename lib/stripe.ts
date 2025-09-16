import { loadStripe, Stripe } from '@stripe/stripe-js'

let stripePromise: Promise<Stripe | null>

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
  }
  return stripePromise
}

export const createPaymentIntent = async (amount: number, currency: string = 'usd') => {
  try {
    const response = await fetch('/api/payments/stripe/create-payment-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100), // Convert to cents
        currency,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to create payment intent')
    }

    const { client_secret } = await response.json()
    return client_secret
  } catch (error) {
    console.error('Error creating payment intent:', error)
    throw error
  }
}

export const confirmPayment = async (stripe: Stripe, clientSecret: string) => {
  try {
    const { error, paymentIntent } = await stripe.confirmPayment({
      clientSecret,
      confirmParams: {
        return_url: `${window.location.origin}/payment/success`,
      },
    })

    if (error) {
      throw new Error(error.message)
    }

    return paymentIntent
  } catch (error) {
    console.error('Error confirming payment:', error)
    throw error
  }
}

export const createSubscription = async (priceId: string, customerId?: string) => {
  try {
    const response = await fetch('/api/payments/stripe/create-subscription', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        price_id: priceId,
        customer_id: customerId,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to create subscription')
    }

    const { client_secret } = await response.json()
    return client_secret
  } catch (error) {
    console.error('Error creating subscription:', error)
    throw error
  }
}
