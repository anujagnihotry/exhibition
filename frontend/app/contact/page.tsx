export default function ContactPage() {
  return (
    <main className="shell">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-[2.5rem] border border-white/70 p-10 shadow-panel">
          <h1 className="font-display text-5xl text-pine">Contact Us</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">Reach the platform team for partnerships, support, or enterprise onboarding.</p>
          <div className="mt-8 space-y-2 text-sm text-slate-600">
            <p>Email: hello@exhibition.example</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>
        <form className="glass rounded-[2.5rem] border border-white/70 p-10 shadow-panel">
          <div className="grid gap-4">
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Name" />
            <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
            <textarea className="min-h-40 rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Message" />
            <button className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">Send Message</button>
          </div>
        </form>
      </div>
    </main>
  );
}

