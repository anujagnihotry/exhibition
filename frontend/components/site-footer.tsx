import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="shell pt-0">
      <div className="glass rounded-[2rem] border border-white/60 px-8 py-10 shadow-panel">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl text-pine">Virtual Exhibition Platform</p>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Launch premium digital booths, capture qualified leads, and turn brand storytelling into measurable revenue.
            </p>
          </div>
          <div className="flex gap-4 text-sm text-slate-600">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

