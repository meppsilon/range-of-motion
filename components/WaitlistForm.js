'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const trimmed = email.trim()
    if (!trimmed || !isValidEmail(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)
    const { error: insertError } = await supabase
      .from('waitlist')
      .insert([{ email: trimmed }])
    setLoading(false)

    if (insertError) {
      if (insertError.code === '23505') setError("You're already on the list!")
      else setError('Something went wrong. Please try again.')
      return
    }

    setSubmitted(true)
    setEmail('')
  }

  if (submitted) {
    return (
      <p className="font-medium text-maroon">
        You&apos;re on the list! We&apos;ll be in touch.
      </p>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        required
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 rounded-lg border border-maroon/20 bg-white px-4 py-3 text-maroon placeholder-maroon/40 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-maroon/40"
      />
      <button
        type="submit"
        disabled={loading}
        className="cursor-pointer rounded-lg bg-maroon px-6 py-3 font-semibold text-cream transition-colors hover:bg-maroon-dark disabled:opacity-50"
      >
        {loading ? 'Joining…' : 'Notify me'}
      </button>
      {error && <p className="text-sm text-maroon/80 sm:hidden">{error}</p>}
    </form>
  )
}
