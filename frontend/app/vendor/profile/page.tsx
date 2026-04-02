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

export default function VendorProfilePage() {
  return (
    <DashboardShell title="Brand Profile" subtitle="Submit the brand information reviewed by admin." links={links}>
      <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
        <div className="grid gap-4 md:grid-cols-2">
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Brand Name" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Category" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Contact Email" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Contact Phone" />
          <textarea className="min-h-36 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder="Brand Description" />
          <button className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white md:col-span-2">Save Profile</button>
        </div>
      </div>
    </DashboardShell>
  );
}

