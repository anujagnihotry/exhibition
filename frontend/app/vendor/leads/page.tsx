import { DashboardShell } from "../../../components/dashboard-shell";

const links = [
  { href: "/vendor/dashboard", label: "Overview" },
  { href: "/vendor/profile", label: "Profile" },
  { href: "/vendor/booths", label: "Booths" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/leads", label: "Leads" },
  { href: "/vendor/analytics", label: "Analytics" },
  { href: "/vendor/subscription", label: "Subscription" }
];

const leads = [
  { name: "Priya Shah", company: "Retail Hub", interest: "Smart Sampling Kiosk", status: "NEW" },
  { name: "Daniel Lee", company: "Expo Works", interest: "Immersive Display Wall", status: "FOLLOW_UP" }
];

export default function VendorLeadsPage() {
  return (
    <DashboardShell title="Leads" subtitle="Monitor booth and product inquiries, then export to your sales workflow." links={links}>
      <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
        <div className="space-y-3">
          {leads.map((lead) => (
            <div key={lead.name} className="rounded-[1.5rem] bg-white/70 p-5">
              <p className="font-semibold">{lead.name}</p>
              <p className="mt-1 text-sm text-slate-600">{lead.company}</p>
              <p className="mt-3 text-sm text-slate-700">Interest: {lead.interest}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-coral">{lead.status}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}

