import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { getProduct } from '@/lib/products'

export async function POST(request) {
  if (!stripe) {
    return NextResponse.json(
      { error: 'Payments are not configured. Set STRIPE_SECRET_KEY.' },
      { status: 500 },
    )
  }

  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const items = Array.isArray(body?.items) ? body.items : []
  if (items.length === 0) {
    return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 })
  }

  // Build line items from the server-side catalog only — never trust prices
  // sent by the client.
  const line_items = []
  for (const item of items) {
    const product = getProduct(item.slug)
    const quantity = Number.parseInt(item.quantity, 10)
    if (!product || !Number.isInteger(quantity) || quantity < 1) {
      return NextResponse.json(
        { error: 'Cart contains an invalid item.' },
        { status: 400 },
      )
    }
    line_items.push({
      quantity,
      price_data: {
        currency: product.currency,
        unit_amount: product.price,
        product_data: {
          name: product.name,
          description: product.tagline,
          images: [new URL(product.image, request.nextUrl.origin).toString()],
        },
      },
    })
  }

  const origin = request.nextUrl.origin

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      shipping_address_collection: { allowed_countries: ['US', 'CA'] },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    })
    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error('Stripe checkout error:', err)
    return NextResponse.json(
      { error: 'Could not start checkout. Please try again.' },
      { status: 500 },
    )
  }
}
