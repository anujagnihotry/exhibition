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

export default function AdminDashboardPage() {
  return (
    <DashboardShell title="Admin Control" subtitle="Approve vendors, moderate products, and manage marketplace quality." links={links}>
      <div className="grid gap-5 md:grid-cols-4">
        <MetricCard label="Users" value="8.2k" detail="Registered visitors and vendors." />
        <MetricCard label="Vendors" value="214" detail="Brand owners across all categories." />
        <MetricCard label="Products" value="4.8k" detail="Published product listings." />
        <MetricCard label="Leads" value="1.9k" detail="Marketplace-generated leads this month." />
      </div>
    </DashboardShell>
  );
}

