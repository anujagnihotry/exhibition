import { DashboardShell } from "../../../components/dashboard-shell";

const links = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/analytics", label: "Analytics" }
];

export default function AdminProductsPage() {
  return (
    <DashboardShell title="Product Moderation" subtitle="Review content quality, featured placement, and policy compliance." links={links}>
      <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
        <p className="text-slate-600">Products can be reviewed, featured, or taken down from this module once API integration is connected.</p>
      </div>
    </DashboardShell>
  );
}

