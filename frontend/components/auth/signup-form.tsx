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

export function SignupForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    brandName: "",
    category: "",
    description: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await apiRequest<AuthPayload>("/auth/signup", {
        method: "POST",
        body: {
          name: form.name,
          email: form.email,
          mobile: form.mobile,
          password: form.password,
          role: "VENDOR"
        }
      });
      await login(response.data.tokens, response.data.user);
      setSuccess("Account created. Finish your vendor profile in the dashboard and verify your email.");
      router.push("/vendor/profile");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to create account");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl glass rounded-[2.5rem] border border-white/70 p-10 shadow-panel">
      <h1 className="font-display text-5xl text-pine">Vendor Signup</h1>
      <p className="mt-3 text-sm text-slate-600">Create your vendor account first, then complete the brand profile from the vendor dashboard.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <input value={form.name} onChange={(e) => update("name", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Full Name" />
        <input value={form.email} onChange={(e) => update("email", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
        <input value={form.mobile} onChange={(e) => update("mobile", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Mobile" />
        <input value={form.password} onChange={(e) => update("password", e.target.value)} type="password" className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Password" />
        <input value={form.brandName} onChange={(e) => update("brandName", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Brand Name" />
        <input value={form.category} onChange={(e) => update("category", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Category" />
        <textarea value={form.description} onChange={(e) => update("description", e.target.value)} className="min-h-36 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder="Brand description" />
      </div>
      <div className="mt-6">
        <FormMessage error={error} success={success} />
      </div>
      <button disabled={loading} className="mt-6 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
        {loading ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
}

