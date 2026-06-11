import Image from 'next/image'
import Link from 'next/link'
import { getProduct, formatPrice } from '@/lib/products'
import WaitlistForm from '@/components/WaitlistForm'

export default function Home() {
  const product = getProduct('micro-load-set')

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-maroon/60">
            Elevated strength training for women
          </p>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
            The 2.5 lb jump your dumbbells were missing.
          </h1>
          <p className="max-w-md text-lg text-maroon/70">
            {product.tagline} Clamp on a pair and progress in increments that
            actually fit how you train.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={`/products/${product.slug}`}
              className="rounded-lg bg-maroon px-6 py-3 font-semibold text-cream transition-colors hover:bg-maroon-dark"
            >
              Shop the set — {formatPrice(product.price, product.currency)}
            </Link>
            <Link
              href="/shop"
              className="font-semibold text-maroon underline hover:no-underline"
            >
              View all
            </Link>
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-2xl bg-white shadow-sm">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-6"
          />
        </div>
      </section>

      {/* Feature band */}
      <section className="border-y border-maroon/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
          {[
            {
              title: '+2.5 lb, exactly',
              body: 'Two 1.25 lb attachments load both ends for the increment fixed dumbbells skip.',
            },
            {
              title: 'Tool-free clamp',
              body: 'Snaps onto standard handles and grips with a knurled surface that stays put.',
            },
            {
              title: 'Built to last',
              body: 'Matte, corrosion-resistant finish made for daily training.',
            },
          ].map((f) => (
            <div key={f.title} className="space-y-2">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="text-maroon/70">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Waitlist */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-2xl font-semibold">More is coming.</h2>
        <p className="mx-auto mt-2 max-w-md text-maroon/70">
          Join the list for new drops, restocks, and early access.
        </p>
        <div className="mt-6 flex justify-center">
          <WaitlistForm />
        </div>
      </section>
    </div>
  )
}
