import { DashboardShell } from "../../../components/dashboard-shell";

const links = [
  { href: "/admin/dashboard", label: "Overview" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/analytics", label: "Analytics" }
];

const vendors = [
  { brand: "Aurora Living", status: "PENDING" },
  { brand: "Volt Machines", status: "APPROVED" }
];

export default function AdminVendorsPage() {
  return (
    <DashboardShell title="Vendor Approval" subtitle="Review new brand submissions before activation." links={links}>
      <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
        <div className="space-y-3">
          {vendors.map((vendor) => (
            <div key={vendor.brand} className="flex items-center justify-between rounded-[1.5rem] bg-white/70 p-5">
              <div>
                <p className="font-semibold">{vendor.brand}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-coral">{vendor.status}</p>
              </div>
              <div className="flex gap-3">
                <button className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold">Reject</button>
                <button className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white">Approve</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}

