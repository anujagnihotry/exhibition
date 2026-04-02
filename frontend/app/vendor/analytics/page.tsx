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

export default function VendorAnalyticsPage() {
  return (
    <DashboardShell title="Analytics" subtitle="Measure booth engagement, product performance, and lead conversion." links={links}>
      <div className="grid gap-5 md:grid-cols-3">
        <MetricCard label="Booth Visits" value="12.4k" detail="Tracked booth sessions over the last 30 days." />
        <MetricCard label="Product Views" value="31.8k" detail="High-intent interactions across product detail pages." />
        <MetricCard label="Appointments" value="42" detail="Scheduled meetings booked from booth pages." />
      </div>
    </DashboardShell>
  );
}

