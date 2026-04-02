import { DashboardShell } from "../../../components/dashboard-shell";
import { MetricCard } from "../../../components/metric-card";

const links = [
  { href: "/vendor/dashboard", label: "Overview" },
  { href: "/vendor/profile", label: "Profile" },
  { href: "/vendor/booths", label: "Booths" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/leads", label: "Leads" },
  { href: "/vendor/analytics", label: "Analytics" },
  { href: "/vendor/subscription", label: "Subscription" }
];

export default function VendorDashboardPage() {
  return (
    <DashboardShell title="Vendor Studio" subtitle="Manage your booth, products, leads, and subscription." links={links}>
      <div className="grid gap-5 md:grid-cols-3">
        <MetricCard label="Leads" value="148" detail="Qualified buyer inquiries across booth and product pages." />
        <MetricCard label="Products" value="36" detail="Catalog entries currently published to your booth." />
        <MetricCard label="Visits" value="12.4k" detail="Booth sessions tracked this month." />
      </div>
      <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
        <h2 className="font-display text-3xl text-pine">Action Queue</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.5rem] bg-white/70 p-5">
            <p className="font-semibold">Vendor approval status</p>
            <p className="mt-2 text-sm text-slate-600">Awaiting admin approval before public activation.</p>
          </div>
          <div className="rounded-[1.5rem] bg-white/70 p-5">
            <p className="font-semibold">Premium recommendation</p>
            <p className="mt-2 text-sm text-slate-600">Upgrade to unlock featured product slots and CSV exports.</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

