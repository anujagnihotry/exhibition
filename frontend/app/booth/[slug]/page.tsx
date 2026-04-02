import { ProductCard } from "../../../components/product-card";
import { trendingProducts } from "../../../lib/data";

export default async function BoothDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <main className="space-y-8 pb-12">
      <section className="shell">
        <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel md:p-10">
          <div className="h-72 rounded-[2rem] bg-gradient-to-r from-pine/80 via-pine/50 to-gold/40" />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-coral">Custom booth</p>
              <h1 className="mt-4 font-display text-5xl text-white md:text-6xl">{slug.replaceAll("-", " ")}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
                Brand-controlled virtual booth with themed visuals, featured products, embedded media, downloadable catalogs, live chat, and appointments.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white/15 p-6 text-white backdrop-blur">
              <p className="text-sm uppercase tracking-[0.18em] text-white/70">Visitor actions</p>
              <div className="mt-4 grid gap-3">
                <button className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-pine">Book Appointment</button>
                <button className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white">Open Catalog</button>
                <button className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white">Live Chat</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="shell">
        <div className="grid gap-5 md:grid-cols-3">
          {trendingProducts.map((product) => (
            <ProductCard key={product.slug} {...product} />
          ))}
        </div>
      </section>
      <section className="shell">
        <div className="grid gap-6 lg:grid-cols-2">
          <form className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel">
            <p className="text-sm uppercase tracking-[0.18em] text-coral">Inquiry Form</p>
            <div className="mt-5 grid gap-4">
              <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Name" />
              <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
              <textarea className="min-h-36 rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Tell the vendor what you need" />
              <button className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">Send Inquiry</button>
            </div>
          </form>
          <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel">
            <p className="text-sm uppercase tracking-[0.18em] text-coral">Embedded Media</p>
            <div className="mt-5 h-64 rounded-[2rem] bg-white/70" />
            <p className="mt-5 text-sm leading-7 text-slate-600">Video demonstrations and PDF catalogs can be embedded here to enrich the booth journey.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

