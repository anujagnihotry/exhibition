import Link from "next/link";

export function ProductCard({
  name,
  category,
  price,
  slug
}: {
  name: string;
  category: string;
  price: string;
  slug: string;
}) {
  return (
    <Link href={`/products/${slug}`} className="glass block rounded-[2rem] border border-white/70 p-6 shadow-panel transition hover:-translate-y-1">
      <div className="h-44 rounded-[1.5rem] bg-gradient-to-br from-coral/30 via-white to-gold/20" />
      <p className="mt-5 text-sm uppercase tracking-[0.18em] text-slate-500">{category}</p>
      <h3 className="mt-2 text-xl font-semibold text-ink">{name}</h3>
      <p className="mt-3 text-sm text-slate-600">{price}</p>
    </Link>
  );
}

