export default function SignupPage() {
  return (
    <main className="shell">
      <div className="mx-auto max-w-2xl glass rounded-[2.5rem] border border-white/70 p-10 shadow-panel">
        <h1 className="font-display text-5xl text-pine">Vendor Signup</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Full Name" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Mobile" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Brand Name" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder="Category" />
          <textarea className="min-h-36 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder="Brand description" />
          <button className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white md:col-span-2">Create Account</button>
        </div>
      </div>
    </main>
  );
}

