import { DashboardShell } from "../../../components/dashboard-shell";
import { VendorSubscriptionCards } from "../../../components/vendor/vendor-subscription-cards";

const links = [
  { href: "/vendor/dashboard", label: "Overview" },
  { href: "/vendor/profile", label: "Profile" },
  { href: "/vendor/booths", label: "Booths" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/leads", label: "Leads" },
  { href: "/vendor/analytics", label: "Analytics" },
  { href: "/vendor/subscription", label: "Subscription" }
];

export default function VendorSubscriptionPage() {
  return (
    <DashboardShell title="Subscription" subtitle="Manage monetization and upgrade through Razorpay-backed checkout." links={links}>
      <VendorSubscriptionCards />
    </DashboardShell>
  );
}
