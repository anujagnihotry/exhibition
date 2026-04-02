"use client";

import Link from "next/link";
import { useAuth } from "../hooks/use-auth";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/vendor/dashboard", label: "Vendor" },
  { href: "/admin/dashboard", label: "Admin" }
];

export function SiteHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="shell">
      <div className="glass flex items-center justify-between rounded-full border border-white/60 px-5 py-3 shadow-panel">
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight text-pine">
          Exhibition
        </Link>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-coral">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden text-sm text-slate-600 md:block">{user.name}</span>
              <button onClick={logout} className="text-sm font-medium text-slate-600">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-slate-600">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
              >
                Start Selling
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
