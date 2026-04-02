import { DashboardShell } from "../../../components/dashboard-shell";

const links = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/analytics", label: "Analytics" }
];

export default function AdminCategoriesPage() {
  return (
    <DashboardShell title="Categories" subtitle="Manage navigation and taxonomy for products and vendors." links={links}>
      <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
        <div className="grid gap-4 md:grid-cols-2">
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Category Name" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Parent Category" />
        </div>
      </div>
    </DashboardShell>
  );
}

