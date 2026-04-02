import { DashboardShell } from "../../../components/dashboard-shell";
import { MetricCard } from "../../../components/metric-card";

const links = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/analytics", label: "Analytics" }
];

export default function AdminAnalyticsPage() {
  return (
    <DashboardShell title="Marketplace Analytics" subtitle="Track visits, product engagement, and lead volume across the platform." links={links}>
      <div className="grid gap-5 md:grid-cols-3">
        <MetricCard label="Booth Visits" value="184k" detail="All public booth sessions." />
        <MetricCard label="Product Views" value="461k" detail="Marketplace-wide content engagement." />
        <MetricCard label="Lead Volume" value="7.8k" detail="Lead submissions captured from products and booths." />
      </div>
    </DashboardShell>
  );
}

