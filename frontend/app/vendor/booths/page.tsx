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

export default function VendorBoothsPage() {
  return (
    <DashboardShell title="Exhibition Booths" subtitle="Customize booth visuals, media, featured products, and booking flows." links={links}>
      <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
        <div className="grid gap-4">
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Booth Title" />
          <textarea className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Summary" />
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Banner URL" />
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Intro Video URL" />
          </div>
          <button className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">Create Booth</button>
        </div>
      </div>
    </DashboardShell>
  );
}

