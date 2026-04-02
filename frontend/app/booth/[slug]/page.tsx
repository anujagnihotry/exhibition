import { BoothAppointmentForm } from "../../../components/booth/booth-appointment-form";
import { BoothInquiryForm } from "../../../components/booth/booth-inquiry-form";
import { ProductCard } from "../../../components/product-card";
import { trendingProducts } from "../../../lib/data";

async function getExhibition(slug: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
  try {
    const response = await fetch(`${baseUrl}/exhibitions/${slug}`, { cache: "no-store" });
    const payload = (await response.json()) as {
      data?: {
        id: string;
        title: string;
        summary: string;
        vendor: { id: string; brandName: string };
      };
    };
    return payload.data ?? null;
  } catch {
    return null;
  }
}

export default async function BoothDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exhibition = await getExhibition(slug);
  const vendorId = exhibition?.vendor.id ?? "";
  const exhibitionId = exhibition?.id ?? "";

  return (
    <main className="space-y-8 pb-12">
      <section className="shell">
        <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel md:p-10">
          <div className="h-72 rounded-[2rem] bg-gradient-to-r from-pine/80 via-pine/50 to-gold/40" />
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-coral">Custom booth</p>
              <h1 className="mt-4 font-display text-5xl text-white md:text-6xl">{exhibition?.title ?? slug.replaceAll("-", " ")}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
                {exhibition?.summary ?? "Brand-controlled virtual booth with themed visuals, featured products, embedded media, downloadable catalogs, live chat, and appointments."}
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
          {vendorId ? <BoothInquiryForm vendorId={vendorId} exhibitionId={exhibitionId} /> : <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel text-sm text-slate-600">Start the backend and create a booth to enable live inquiry submission here.</div>}
          {exhibitionId ? <BoothAppointmentForm exhibitionId={exhibitionId} /> : <div className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel text-sm text-slate-600">Appointment booking becomes active when a real exhibition record is available.</div>}
        </div>
      </section>
    </main>
  );
}
