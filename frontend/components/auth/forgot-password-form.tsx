"use client";

import { useState } from "react";
import { FormMessage } from "../form-message";
import { apiRequest } from "../../services/api";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const response = await apiRequest<{}>("/auth/forgot-password", {
        method: "POST",
        body: { email }
      });
      setSuccess(response.message ?? "Reset OTP sent");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to send reset OTP");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-lg glass rounded-[2.5rem] border border-white/70 p-10 shadow-panel">
      <h1 className="font-display text-4xl text-pine">Forgot Password</h1>
      <div className="mt-8 grid gap-4">
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
        <FormMessage error={error} success={success} />
        <button disabled={loading} className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
          {loading ? "Sending..." : "Send Reset OTP"}
        </button>
      </div>
    </form>
  );
}

