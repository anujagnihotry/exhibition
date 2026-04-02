import { DashboardShell } from "../../../components/dashboard-shell";
import { subscriptions } from "../../../lib/data";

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
      <div className="grid gap-5 md:grid-cols-2">
        {subscriptions.map((plan) => (
          <div key={plan.name} className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-500">{plan.name}</p>
            <p className="mt-3 font-display text-5xl text-pine">{plan.price}</p>
            <div className="mt-5 space-y-2 text-sm text-slate-600">
              {plan.features.map((feature) => (
                <p key={feature}>{feature}</p>
              ))}
            </div>
            <button className="mt-6 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">Choose {plan.name}</button>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}

