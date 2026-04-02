"use client";

import { useState } from "react";
import { FormMessage } from "../form-message";
import { apiRequest } from "../../services/api";

export function BoothInquiryForm({ vendorId, exhibitionId }: { vendorId: string; exhibitionId?: string }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const response = await apiRequest("/leads", {
        method: "POST",
        body: {
          vendorId,
          exhibitionId,
          ...form
        }
      });
      setSuccess(response.message ?? "Inquiry sent");
      setForm({ name: "", email: "", company: "", message: "" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to send inquiry");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel">
      <p className="text-sm uppercase tracking-[0.18em] text-coral">Inquiry Form</p>
      <div className="mt-5 grid gap-4">
        <input value={form.name} onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Name" />
        <input value={form.email} onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
        <input value={form.company} onChange={(e) => setForm((current) => ({ ...current, company: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Company" />
        <textarea value={form.message} onChange={(e) => setForm((current) => ({ ...current, message: e.target.value }))} className="min-h-36 rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Tell the vendor what you need" />
        <FormMessage error={error} success={success} />
        <button disabled={loading} className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
          {loading ? "Sending..." : "Send Inquiry"}
        </button>
      </div>
    </form>
  );
}

