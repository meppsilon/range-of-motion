import Image from 'next/image'
import Link from 'next/link'
import { formatPrice } from '@/lib/products'

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-2xl border border-maroon/10 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-square">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 33vw"
          className="object-contain p-6 transition-transform group-hover:scale-105"
        />
      </div>
      <div className="space-y-1 border-t border-maroon/10 p-4">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm text-maroon/70">{product.tagline}</p>
        <p className="pt-1 font-semibold">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
    </Link>
  )
}
