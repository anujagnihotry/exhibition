"use client";

import { useState } from "react";
import { FormMessage } from "../form-message";
import { useAuth } from "../../hooks/use-auth";
import { apiRequest } from "../../services/api";

export function VendorBoothForm() {
  const { user, tokens } = useAuth();
  const [form, setForm] = useState({
    title: "",
    summary: "",
    bannerUrl: "",
    introVideoUrl: "",
    catalogUrl: "",
    published: false
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function update(key: keyof typeof form, value: string | boolean) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tokens?.accessToken || !user?.vendor?.id) {
      setError("Complete vendor profile approval setup first.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await apiRequest("/exhibitions", {
        method: "POST",
        token: tokens.accessToken,
        body: {
          vendorId: user.vendor.id,
          title: form.title,
          summary: form.summary,
          bannerUrl: form.bannerUrl || undefined,
          introVideoUrl: form.introVideoUrl || undefined,
          catalogUrl: form.catalogUrl || undefined,
          themeJson: {
            palette: ["#1f3a33", "#f5efe4", "#d97757"]
          },
          featuredProductIds: [],
          published: form.published
        }
      });
      setSuccess(response.message ?? "Booth created");
      setForm({ title: "", summary: "", bannerUrl: "", introVideoUrl: "", catalogUrl: "", published: false });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to create booth");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
      <div className="grid gap-4">
        <input value={form.title} onChange={(e) => update("title", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Booth Title" />
        <textarea value={form.summary} onChange={(e) => update("summary", e.target.value)} className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Summary" />
        <div className="grid gap-4 md:grid-cols-2">
          <input value={form.bannerUrl} onChange={(e) => update("bannerUrl", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Banner URL" />
          <input value={form.introVideoUrl} onChange={(e) => update("introVideoUrl", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Intro Video URL" />
        </div>
        <input value={form.catalogUrl} onChange={(e) => update("catalogUrl", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Catalog PDF URL" />
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input type="checkbox" checked={form.published} onChange={(e) => update("published", e.target.checked)} />
          Publish immediately
        </label>
        <FormMessage error={error} success={success} />
        <button disabled={loading} className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
          {loading ? "Creating..." : "Create Booth"}
        </button>
      </div>
    </form>
  );
}

