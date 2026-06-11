// Single source of truth for the catalog. Prices are in USD cents and are
// treated as authoritative on the server (the checkout API never trusts a
// price sent from the browser). Add more entries here to grow the catalog.

export const products = [
  {
    slug: 'micro-load-set',
    name: 'Micro-Load Set',
    tagline: 'Two 1.25 lb attachments — a 2.5 lb jump, made easy.',
    // Price for the full set of 2.
    price: 3900, // $39.00
    currency: 'usd',
    weightPerPlateLb: 1.25,
    platesPerSet: 2,
    image: '/hero.png',
    images: ['/hero.png'],
    description:
      'A pair of precision-weighted attachments that clamp onto your dumbbells to add 1.25 lb each. Sold as a set of two so you can load both ends and add a clean 2.5 lb — the increment most dumbbell sets skip. Designed for women who have outgrown the jump from one fixed weight to the next.',
    features: [
      '1.25 lb per attachment, 2 per set (2.5 lb total)',
      'Tool-free clamp fits standard dumbbell handles',
      'Knurled grip surface stays put mid-set',
      'Matte, corrosion-resistant finish',
    ],
  },
]

export function getProduct(slug) {
  return products.find((p) => p.slug === slug) || null
}

export function formatPrice(cents, currency = 'usd') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(cents / 100)
}
