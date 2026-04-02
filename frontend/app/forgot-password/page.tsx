export default function ForgotPasswordPage() {
  return (
    <main className="shell">
      <div className="mx-auto max-w-lg glass rounded-[2.5rem] border border-white/70 p-10 shadow-panel">
        <h1 className="font-display text-4xl text-pine">Forgot Password</h1>
        <input className="mt-8 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
        <button className="mt-4 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">Send Reset OTP</button>
      </div>
    </main>
  );
}

