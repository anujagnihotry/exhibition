"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormMessage } from "../form-message";
import { useAuth } from "../../hooks/use-auth";
import { apiRequest, SessionUser, Tokens } from "../../services/api";

interface AuthPayload {
  user: SessionUser;
  tokens: Tokens;
}

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [mode, setMode] = useState<"password" | "otp">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handlePasswordLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await apiRequest<AuthPayload>("/auth/login", {
        method: "POST",
        body: { email, password }
      });
      await login(response.data.tokens, response.data.user);
      router.push(response.data.user.role === "SUPER_ADMIN" ? "/admin/dashboard" : "/vendor/dashboard");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to login");
    } finally {
      setLoading(false);
    }
  }

  async function requestOtp() {
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const response = await apiRequest<{ mobile: string }>("/auth/mobile-login/request", {
        method: "POST",
        body: { mobile }
      });
      setSuccess(response.message ?? `OTP sent to ${response.data.mobile}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to send OTP");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await apiRequest<AuthPayload>("/auth/mobile-login/verify", {
        method: "POST",
        body: { mobile, code: otp }
      });
      await login(response.data.tokens, response.data.user);
      router.push("/");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to verify OTP");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg glass rounded-[2.5rem] border border-white/70 p-10 shadow-panel">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setMode("password")}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "password" ? "bg-pine text-white" : "bg-white/70 text-slate-700"}`}
        >
          Email Login
        </button>
        <button
          type="button"
          onClick={() => setMode("otp")}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "otp" ? "bg-pine text-white" : "bg-white/70 text-slate-700"}`}
        >
          Mobile OTP
        </button>
      </div>
      <h1 className="mt-6 font-display text-5xl text-pine">Login</h1>
      <p className="mt-3 text-sm text-slate-600">Use email/password or a mobile OTP to enter the platform.</p>
      <FormMessage error={error} success={success} />

      {mode === "password" ? (
        <form onSubmit={handlePasswordLogin} className="mt-8 grid gap-4">
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Password" />
          <button disabled={loading} className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyOtp} className="mt-8 grid gap-4">
          <input value={mobile} onChange={(e) => setMobile(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Mobile Number" />
          <div className="flex gap-3">
            <input value={otp} onChange={(e) => setOtp(e.target.value)} className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="OTP" />
            <button type="button" onClick={requestOtp} disabled={loading} className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold">
              Send OTP
            </button>
          </div>
          <button disabled={loading} className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>
      )}
    </div>
  );
}

