import { DashboardShell } from "../../../components/dashboard-shell";
import { VendorLeadsPanel } from "../../../components/vendor/vendor-leads-panel";

const links = [
  { href: "/vendor/dashboard", label: "Overview" },
  { href: "/vendor/profile", label: "Profile" },
  { href: "/vendor/booths", label: "Booths" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/leads", label: "Leads" },
  { href: "/vendor/analytics", label: "Analytics" },
  { href: "/vendor/subscription", label: "Subscription" }
];

export default function VendorLeadsPage() {
  return (
    <DashboardShell title="Leads" subtitle="Monitor booth and product inquiries, then export to your sales workflow." links={links}>
      <VendorLeadsPanel />
    </DashboardShell>
  );
}
