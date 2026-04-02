export default function ResetPasswordPage() {
  return (
    <main className="shell">
      <div className="mx-auto max-w-lg glass rounded-[2.5rem] border border-white/70 p-10 shadow-panel">
        <h1 className="font-display text-4xl text-pine">Reset Password</h1>
        <div className="mt-8 grid gap-4">
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="OTP" />
          <input type="password" className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="New Password" />
          <button className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">Update Password</button>
        </div>
      </div>
    </main>
  );
}

