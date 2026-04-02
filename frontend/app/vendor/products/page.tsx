import { DashboardShell } from "../../../components/dashboard-shell";

const links = [
  { href: "/vendor/dashboard", label: "Overview" },
  { href: "/vendor/profile", label: "Profile" },
  { href: "/vendor/booths", label: "Booths" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/leads", label: "Leads" },
  { href: "/vendor/analytics", label: "Analytics" },
  { href: "/vendor/subscription", label: "Subscription" }
];

export default function VendorProductsPage() {
  return (
    <DashboardShell title="Products" subtitle="Publish specifications, media, tags, and conversion calls to action." links={links}>
      <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
        <div className="grid gap-4 md:grid-cols-2">
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Product Name" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="SKU" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Price" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Tags (comma separated)" />
          <textarea className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder="Description" />
          <textarea className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder='Specifications JSON, e.g. {"material":"aluminium"}' />
          <button className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white md:col-span-2">Save Product</button>
        </div>
      </div>
    </DashboardShell>
  );
}

