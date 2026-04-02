import { DashboardShell } from "../../../components/dashboard-shell";
import { VendorProfileForm } from "../../../components/vendor/vendor-profile-form";

const links = [
  { href: "/vendor/dashboard", label: "Overview" },
  { href: "/vendor/profile", label: "Profile" },
  { href: "/vendor/booths", label: "Booths" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/leads", label: "Leads" },
  { href: "/vendor/analytics", label: "Analytics" },
  { href: "/vendor/subscription", label: "Subscription" }
];

export default function VendorProfilePage() {
  return (
    <DashboardShell title="Brand Profile" subtitle="Submit the brand information reviewed by admin." links={links}>
      <VendorProfileForm />
    </DashboardShell>
  );
}
