import { DashboardShell } from "../../../components/dashboard-shell";

const links = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/analytics", label: "Analytics" }
];

export default function AdminUsersPage() {
  return (
    <DashboardShell title="Users" subtitle="Manage visitors, vendors, and support interventions." links={links}>
      <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
        <p className="text-slate-600">User moderation, role adjustment, and account review surfaces belong here.</p>
      </div>
    </DashboardShell>
  );
}

