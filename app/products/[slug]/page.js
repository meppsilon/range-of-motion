import Image from 'next/image'
import { notFound } from 'next/navigation'
import { products, getProduct, formatPrice } from '@/lib/products'
import AddToCart from '@/components/AddToCart'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return { title: 'Not found — Range of Motion' }
  return {
    title: `${product.name} — Range of Motion`,
    description: product.tagline,
  }
}

export default async function ProductPage({ params }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-8"
        />
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="text-lg text-maroon/70">{product.tagline}</p>
          <p className="text-2xl font-semibold">
            {formatPrice(product.price, product.currency)}
            <span className="ml-2 text-sm font-normal text-maroon/60">
              set of {product.platesPerSet}
            </span>
          </p>
        </div>

        <AddToCart slug={product.slug} />

        <p className="text-maroon/80">{product.description}</p>

        <ul className="space-y-2 border-t border-maroon/10 pt-6">
          {product.features.map((f) => (
            <li key={f} className="flex gap-2 text-maroon/80">
              <span aria-hidden className="text-maroon">
                —
              </span>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
