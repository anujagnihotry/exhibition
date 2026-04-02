"use client";

import { useEffect, useState } from "react";
import { FormMessage } from "../form-message";
import { useAuth } from "../../hooks/use-auth";
import { apiFetch, apiRequest } from "../../services/api";

interface Category {
  id: string;
  name: string;
}

export function VendorProfileForm() {
  const { user, tokens, refreshUser, loading } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({
    brandName: "",
    logoUrl: "",
    description: "",
    contactEmail: "",
    contactPhone: "",
    websiteUrl: "",
    address: "",
    categoryId: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void apiFetch<Category[]>("/categories").then(setCategories).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!user) return;
    setForm((current) => ({
      ...current,
      brandName: user.vendor?.brandName ?? current.brandName,
      contactEmail: user.email ?? current.contactEmail
    }));
  }, [user]);

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tokens?.accessToken) {
      setError("Please login first.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      if (user?.vendor?.id) {
        const response = await apiRequest(`/vendors/${user.vendor.id}`, {
          method: "PATCH",
          token: tokens.accessToken,
          body: form
        });
        setSuccess(response.message ?? "Vendor profile updated");
      } else {
        const response = await apiRequest("/vendors", {
          method: "POST",
          token: tokens.accessToken,
          body: form
        });
        setSuccess(response.message ?? "Vendor profile submitted for approval");
      }
      await refreshUser();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to save vendor profile");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">Loading profile...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
      <div className="grid gap-4 md:grid-cols-2">
        <input value={form.brandName} onChange={(e) => update("brandName", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Brand Name" />
        <select value={form.categoryId} onChange={(e) => update("categoryId", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <input value={form.contactEmail} onChange={(e) => update("contactEmail", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Contact Email" />
        <input value={form.contactPhone} onChange={(e) => update("contactPhone", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Contact Phone" />
        <input value={form.logoUrl} onChange={(e) => update("logoUrl", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Logo URL" />
        <input value={form.websiteUrl} onChange={(e) => update("websiteUrl", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Website URL" />
        <input value={form.address} onChange={(e) => update("address", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder="Address" />
        <textarea value={form.description} onChange={(e) => update("description", e.target.value)} className="min-h-36 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder="Brand Description" />
      </div>
      <div className="mt-6">
        <FormMessage error={error} success={success || (user?.vendor ? `Current status: ${user.vendor.status}` : "")} />
      </div>
      <button disabled={saving} className="mt-6 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
        {saving ? "Saving..." : user?.vendor ? "Save Profile" : "Submit For Approval"}
      </button>
    </form>
  );
}

