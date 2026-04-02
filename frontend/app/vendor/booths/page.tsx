import { DashboardShell } from "../../../components/dashboard-shell";
import { VendorBoothForm } from "../../../components/vendor/vendor-booth-form";

const links = [
  { href: "/vendor/dashboard", label: "Overview" },
  { href: "/vendor/profile", label: "Profile" },
  { href: "/vendor/booths", label: "Booths" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/leads", label: "Leads" },
  { href: "/vendor/analytics", label: "Analytics" },
  { href: "/vendor/subscription", label: "Subscription" }
];

export default function VendorBoothsPage() {
  return (
    <DashboardShell title="Exhibition Booths" subtitle="Customize booth visuals, media, featured products, and booking flows." links={links}>
      <VendorBoothForm />
    </DashboardShell>
  );
}
