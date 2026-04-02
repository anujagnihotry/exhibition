import { ReactNode } from "react";
import Link from "next/link";

export function DashboardShell({
  title,
  subtitle,
  links,
  children
}: {
  title: string;
  subtitle: string;
  links: Array<{ href: string; label: string }>;
  children: ReactNode;
}) {
  return (
    <div className="shell grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="glass rounded-[2rem] border border-white/70 p-6 shadow-panel">
        <p className="font-display text-3xl text-pine">{title}</p>
        <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
        <nav className="mt-8 space-y-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-white/60">
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="space-y-6">{children}</main>
    </div>
  );
}

