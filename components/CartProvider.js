'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { products } from '@/lib/products'

const CartContext = createContext(null)
const STORAGE_KEY = 'rom-cart'

export function CartProvider({ children }) {
  // items: { [slug]: quantity }
  const [items, setItems] = useState({})
  const [hydrated, setHydrated] = useState(false)

  // Load persisted cart on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch {
      // ignore malformed storage
    }
    setHydrated(true)
  }, [])

  // Persist on change (after initial hydration so we don't clobber storage).
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore quota errors
    }
  }, [items, hydrated])

  const addItem = (slug, qty = 1) =>
    setItems((prev) => ({ ...prev, [slug]: (prev[slug] || 0) + qty }))

  const setQuantity = (slug, qty) =>
    setItems((prev) => {
      const next = { ...prev }
      if (qty <= 0) delete next[slug]
      else next[slug] = qty
      return next
    })

  const removeItem = (slug) =>
    setItems((prev) => {
      const next = { ...prev }
      delete next[slug]
      return next
    })

  const clear = () => setItems({})

  // Hydrate entries against the catalog so the UI always has product details.
  const lineItems = Object.entries(items)
    .map(([slug, quantity]) => {
      const product = products.find((p) => p.slug === slug)
      if (!product) return null
      return { product, quantity }
    })
    .filter(Boolean)

  const count = lineItems.reduce((sum, li) => sum + li.quantity, 0)
  const subtotal = lineItems.reduce(
    (sum, li) => sum + li.product.price * li.quantity,
    0,
  )

  const value = {
    items,
    lineItems,
    count,
    subtotal,
    hydrated,
    addItem,
    setQuantity,
    removeItem,
    clear,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
