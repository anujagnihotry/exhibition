"use client";

import { useState } from "react";
import { FormMessage } from "../form-message";
import { useAuth } from "../../hooks/use-auth";
import { apiRequest } from "../../services/api";

export function BoothAppointmentForm({ exhibitionId }: { exhibitionId: string }) {
  const { tokens } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", scheduledFor: "", notes: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tokens?.accessToken) {
      setError("Login is required to book an appointment.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const response = await apiRequest(`/exhibitions/${exhibitionId}/appointments`, {
        method: "POST",
        token: tokens.accessToken,
        body: form
      });
      setSuccess(response.message ?? "Appointment booked");
      setForm({ name: "", email: "", phone: "", scheduledFor: "", notes: "" });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to book appointment");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-[2.5rem] border border-white/70 p-8 shadow-panel">
      <p className="text-sm uppercase tracking-[0.18em] text-coral">Book Appointment</p>
      <div className="mt-5 grid gap-4">
        <input value={form.name} onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Name" />
        <input value={form.email} onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Email" />
        <input value={form.phone} onChange={(e) => setForm((current) => ({ ...current, phone: e.target.value }))} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Phone" />
        <input value={form.scheduledFor} onChange={(e) => setForm((current) => ({ ...current, scheduledFor: e.target.value }))} type="datetime-local" className="rounded-2xl border border-slate-200 bg-white px-4 py-3" />
        <textarea value={form.notes} onChange={(e) => setForm((current) => ({ ...current, notes: e.target.value }))} className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Notes" />
        <FormMessage error={error} success={success} />
        <button disabled={loading} className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </div>
    </form>
  );
}
