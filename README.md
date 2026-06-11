# Range of Motion

Ecommerce storefront for Range of Motion — elevated strength training
essentials for women. Built with **Next.js (App Router)**, **Tailwind CSS v4**,
**Supabase** (waitlist), and **Stripe Checkout** (payments).

## First product

**Micro-Load Set** — a pair of 1.25 lb attachments that clamp onto dumbbells to
add a clean 2.5 lb (sold as a set of 2). Catalog lives in
[`lib/products.js`](lib/products.js); add entries there to grow the store.

## Stack

- `app/` — App Router pages: home (`/`), shop (`/shop`),
  product detail (`/products/[slug]`), cart (`/cart`),
  order confirmation (`/checkout/success`), and the
  checkout API (`/api/checkout`).
- `components/` — `CartProvider` (client cart, persisted to `localStorage`),
  header/footer, product card, add-to-cart, waitlist form.
- `lib/` — product catalog, Supabase client, Stripe client.

## Setup

```bash
npm install
cp .env.example .env   # then fill in the values below
npm run dev            # http://localhost:3000
```

### Environment variables

| Variable | Used by | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Waitlist | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Waitlist | Supabase publishable/anon key |
| `STRIPE_SECRET_KEY` | Checkout | Server-only. Get from the [Stripe dashboard](https://dashboard.stripe.com/apikeys). Without a real key, checkout returns an error. |

`.env` is gitignored — set these in your host's dashboard (e.g. Netlify) for
production. Pricing is defined in cents in `lib/products.js` and is enforced
server-side at checkout (client-sent prices are never trusted).

## How checkout works

The cart posts the items' slugs + quantities to `/api/checkout`. The route
rebuilds line items from the server-side catalog, creates a Stripe Checkout
Session, and redirects the browser to Stripe's hosted page. On success Stripe
returns the user to `/checkout/success`, which clears the cart.

> To record orders, add a Stripe webhook (`checkout.session.completed`) that
> writes to a Supabase `orders` table — not yet wired up.

## Deploy

Configured for Netlify via `@netlify/plugin-nextjs` (`netlify.toml`). Set the
environment variables above in the Netlify dashboard.
