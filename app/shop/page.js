import { products } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

export const metadata = {
  title: 'Shop — Range of Motion',
}

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold">Shop</h1>
      <p className="mt-2 text-maroon/70">Strength training essentials.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  )
}
