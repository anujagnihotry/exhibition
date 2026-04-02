import Link from "next/link";

async function getProduct(slug: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
  try {
    const response = await fetch(`${baseUrl}/products/${slug}`, { cache: "no-store" });
    const payload = (await response.json()) as {
      data?: {
        name: string;
        description: string;
        vendor?: { slug: string; brandName: string };
      };
    };
    return payload.data ?? null;
  } catch {
    return null;
  }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);

  return (
    <main className="shell">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel">
          <div className="h-80 rounded-[2rem] bg-gradient-to-br from-coral/30 via-white to-gold/20" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="h-24 rounded-[1.5rem] bg-white/70" />
            <div className="h-24 rounded-[1.5rem] bg-white/70" />
            <div className="h-24 rounded-[1.5rem] bg-white/70" />
          </div>
        </div>
        <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.2em] text-coral">Product detail</p>
          <h1 className="mt-4 font-display text-5xl text-pine">{product?.name ?? slug.replaceAll("-", " ")}</h1>
          <p className="mt-5 text-base leading-8 text-slate-600">
            {product?.description ?? "Rich product storytelling with specifications, optional pricing, videos, catalogs, and configurable calls to action."}
          </p>
          <div className="mt-8 rounded-[2rem] bg-white/70 p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Specifications</p>
            <div className="mt-4 grid gap-3 text-sm text-slate-700">
              <p>Material: Premium alloy</p>
              <p>Assembly: Modular</p>
              <p>Warranty: 12 months</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">Enquire</button>
            <button className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold">Buy Now</button>
            <Link href={product?.vendor ? `/booth/${product.vendor.slug}` : "/"} className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold">
              Visit Booth
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
