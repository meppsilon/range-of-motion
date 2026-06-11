import Stripe from 'stripe'

const key = process.env.STRIPE_SECRET_KEY

// Lazily instantiated so a missing key only errors at request time (during a
// real checkout) rather than at build/import time.
export const stripe = key ? new Stripe(key) : null
