"use client";

import { useState } from "react";
import { FormMessage } from "../form-message";
import { apiRequest } from "../../services/api";

export function ResetPasswordForm() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const response = await apiRequest<{}>("/auth/reset-password", {
        method: "POST",
        body: { email, code, password }
      });
      setSuccess(response.message ?? "Password updated");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to reset password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-lg glass rounded-[2.5rem] border border-white/70 p-10 shadow-panel">
      <h1 className="font-display text-4xl text-pine">Reset Password</h1>
      <div className="mt-8 grid gap-4">
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
        <input value={code} onChange={(e) => setCode(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="OTP" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="New Password" />
        <FormMessage error={error} success={success} />
        <button disabled={loading} className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
          {loading ? "Updating..." : "Update Password"}
        </button>
      </div>
    </form>
  );
}

