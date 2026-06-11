'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/components/CartProvider'
import { formatPrice } from '@/lib/products'

export default function CartPage() {
  const { lineItems, subtotal, setQuantity, removeItem, hydrated } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCheckout = async () => {
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: lineItems.map((li) => ({
            slug: li.product.slug,
            quantity: li.quantity,
          })),
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Checkout failed')
      }
      window.location.href = data.url
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  if (!hydrated) {
    return <div className="mx-auto max-w-3xl px-4 py-12">Loading cart…</div>
  }

  if (lineItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-lg bg-maroon px-6 py-3 font-semibold text-cream transition-colors hover:bg-maroon-dark"
        >
          Browse the shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Cart</h1>

      <ul className="mt-8 divide-y divide-maroon/10 border-y border-maroon/10">
        {lineItems.map(({ product, quantity }) => (
          <li key={product.slug} className="flex gap-4 py-5">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-white">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="80px"
                className="object-contain p-2"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="font-semibold hover:opacity-70"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm text-maroon/60">
                    {formatPrice(product.price, product.currency)} each
                  </p>
                </div>
                <p className="font-semibold tabular-nums">
                  {formatPrice(product.price * quantity, product.currency)}
                </p>
              </div>

              <div className="mt-2 flex items-center gap-4">
                <div className="flex items-center rounded-lg border border-maroon/20">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity(product.slug, quantity - 1)}
                    className="px-3 py-1 text-lg leading-none hover:opacity-60"
                  >
                    −
                  </button>
                  <span className="w-8 text-center tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity(product.slug, quantity + 1)}
                    className="px-3 py-1 text-lg leading-none hover:opacity-60"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(product.slug)}
                  className="text-sm text-maroon/60 underline hover:text-maroon"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between text-lg">
        <span className="font-medium">Subtotal</span>
        <span className="font-semibold tabular-nums">
          {formatPrice(subtotal)}
        </span>
      </div>
      <p className="mt-1 text-right text-sm text-maroon/60">
        Shipping & tax calculated at checkout.
      </p>

      {error && <p className="mt-4 text-sm text-maroon/80">{error}</p>}

      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className="mt-6 w-full rounded-lg bg-maroon px-6 py-3 font-semibold text-cream transition-colors hover:bg-maroon-dark disabled:opacity-50"
      >
        {loading ? 'Redirecting to checkout…' : 'Checkout'}
      </button>
    </div>
  )
}
