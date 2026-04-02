import Link from "next/link";
import { MetricCard } from "../components/metric-card";
import { ProductCard } from "../components/product-card";
import { SectionTitle } from "../components/section-title";
import { categories, featuredBrands, subscriptions, trendingProducts } from "../lib/data";

export default function HomePage() {
  return (
    <main className="space-y-8 pb-12">
      <section className="shell pt-6">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel md:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-coral">Virtual Exhibition Platform</p>
            <h1 className="mt-6 max-w-3xl font-display text-5xl leading-tight text-ink md:text-7xl">
              Premium digital booths built for brands that want better buyers, not just more clicks.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Launch immersive exhibition spaces, present product catalogs beautifully, capture qualified leads, and manage vendor growth from one polished control center.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/signup" className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
                Become a Vendor
              </Link>
              <Link href="/booth/aurora-living" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-ink">
                Explore Demo Booth
              </Link>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <MetricCard label="Booths" value="1,200+" detail="Immersive branded spaces with video, PDFs, live chat, and bookings." />
              <MetricCard label="Leads" value="89%" detail="Average vendor qualification rate with booth-level inquiry funnels." />
              <MetricCard label="Growth" value="3.4x" detail="Top brands uplift visibility using featured listings and premium plans." />
            </div>
          </div>
          <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Smart discovery</p>
            <div className="mt-6 rounded-[2rem] bg-white/70 p-5">
              <input
                placeholder="Search brands, categories, or products"
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none"
              />
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <span key={category} className="rounded-full bg-mist px-4 py-2 text-xs font-semibold text-slate-700">
                    {category}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {featuredBrands.map((brand) => (
                <div key={brand.slug} className="rounded-[1.5rem] bg-white/60 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{brand.category}</p>
                  <p className="mt-1 text-lg font-semibold">{brand.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell">
        <SectionTitle
          eyebrow="Featured Brands"
          title="Curated vendors with premium virtual shelf space"
          body="Admin-managed brand discovery keeps the marketplace polished while helping strong vendors stand out through featured listings."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featuredBrands.map((brand) => (
            <Link key={brand.slug} href={`/booth/${brand.slug}`} className="glass rounded-[2rem] border border-white/70 p-6 shadow-panel">
              <div className="h-36 rounded-[1.5rem] bg-gradient-to-br from-pine/20 via-white to-gold/30" />
              <p className="mt-5 text-sm uppercase tracking-[0.2em] text-slate-500">{brand.category}</p>
              <h3 className="mt-2 text-2xl font-semibold">{brand.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell">
        <SectionTitle
          eyebrow="Trending Products"
          title="Products optimized for discovery, storytelling, and conversion"
          body="Product pages support specifications, videos, PDFs, multiple images, pricing, external links, and inquiry calls to action."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {trendingProducts.map((product) => (
            <ProductCard key={product.slug} {...product} />
          ))}
        </div>
      </section>

      <section className="shell">
        <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel md:p-10">
          <SectionTitle
            eyebrow="Monetization"
            title="Flexible subscription plans for early-stage and growth vendors"
            body="Free gets brands online quickly; Premium adds featured placement, deeper analytics, and lead export for revenue-ready teams."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {subscriptions.map((plan) => (
              <div key={plan.name} className="rounded-[2rem] bg-white/70 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{plan.name}</p>
                <p className="mt-3 font-display text-5xl text-pine">{plan.price}</p>
                <div className="mt-5 space-y-2 text-sm text-slate-600">
                  {plan.features.map((feature) => (
                    <p key={feature}>{feature}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

