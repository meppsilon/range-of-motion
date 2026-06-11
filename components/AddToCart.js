'use client'

import { useState } from 'react'
import { useCart } from '@/components/CartProvider'

export default function AddToCart({ slug }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(slug, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-lg border border-maroon/20">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="px-3 py-2 text-lg leading-none hover:opacity-60"
        >
          −
        </button>
        <span className="w-8 text-center tabular-nums">{qty}</span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQty((q) => q + 1)}
          className="px-3 py-2 text-lg leading-none hover:opacity-60"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="rounded-lg bg-maroon px-6 py-3 font-semibold text-cream transition-colors hover:bg-maroon-dark"
      >
        {added ? 'Added to cart ✓' : 'Add to cart'}
      </button>
    </div>
  )
}
