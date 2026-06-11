'use client'

import Link from 'next/link'
import { useCart } from '@/components/CartProvider'

export default function Header() {
  const { count, hydrated } = useCart()

  return (
    <header className="sticky top-0 z-20 border-b border-maroon/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="text-sm font-semibold uppercase tracking-[0.2em] text-maroon"
        >
          Range of Motion
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link href="/shop" className="hover:opacity-70 transition-opacity">
            Shop
          </Link>
          <Link
            href="/cart"
            className="relative hover:opacity-70 transition-opacity"
          >
            Cart
            {hydrated && count > 0 && (
              <span className="absolute -right-4 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-maroon px-1 text-[10px] font-semibold text-cream">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}
