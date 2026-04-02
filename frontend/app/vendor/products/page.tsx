import { DashboardShell } from "../../../components/dashboard-shell";
import { VendorProductForm } from "../../../components/vendor/vendor-product-form";

const links = [
  { href: "/vendor/dashboard", label: "Overview" },
  { href: "/vendor/profile", label: "Profile" },
  { href: "/vendor/booths", label: "Booths" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/leads", label: "Leads" },
  { href: "/vendor/analytics", label: "Analytics" },
  { href: "/vendor/subscription", label: "Subscription" }
];

export default function VendorProductsPage() {
  return (
    <DashboardShell title="Products" subtitle="Publish specifications, media, tags, and conversion calls to action." links={links}>
      <VendorProductForm />
    </DashboardShell>
  );
}
