'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { useCart } from '@/components/CartProvider'

export default function CheckoutSuccessPage() {
  const { clear, hydrated } = useCart()

  // Clear the cart once, after hydration, so we don't wipe persisted storage
  // before it's loaded.
  useEffect(() => {
    if (hydrated) clear()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated])

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-maroon/60">
        Order confirmed
      </p>
      <h1 className="mt-3 text-3xl font-semibold">Thank you!</h1>
      <p className="mx-auto mt-4 max-w-md text-maroon/70">
        Your order is in. You&apos;ll get a confirmation email with shipping
        details shortly.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-block rounded-lg bg-maroon px-6 py-3 font-semibold text-cream transition-colors hover:bg-maroon-dark"
      >
        Continue shopping
      </Link>
    </div>
  )
}
