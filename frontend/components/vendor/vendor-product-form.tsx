"use client";

import { useEffect, useState } from "react";
import { FormMessage } from "../form-message";
import { useAuth } from "../../hooks/use-auth";
import { apiFetch, apiRequest } from "../../services/api";

interface Category {
  id: string;
  name: string;
}

export function VendorProductForm() {
  const { user, tokens } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({
    categoryId: "",
    name: "",
    description: "",
    specifications: '{"material":"alloy"}',
    price: "",
    sku: "",
    tags: "",
    imageUrls: "",
    videoUrl: "",
    stockStatus: "IN_STOCK",
    ctaType: "ENQUIRE",
    externalLink: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void apiFetch<Category[]>("/categories").then(setCategories).catch(() => undefined);
  }, []);

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tokens?.accessToken || !user?.vendor?.id) {
      setError("Complete vendor profile first.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await apiRequest("/products", {
        method: "POST",
        token: tokens.accessToken,
        body: {
          vendorId: user.vendor.id,
          categoryId: form.categoryId || undefined,
          name: form.name,
          description: form.description,
          specifications: JSON.parse(form.specifications),
          price: form.price ? Number(form.price) : undefined,
          sku: form.sku,
          tags: form.tags.split(",").map((item) => item.trim()).filter(Boolean),
          imageUrls: form.imageUrls.split(",").map((item) => item.trim()).filter(Boolean),
          videoUrl: form.videoUrl || undefined,
          stockStatus: form.stockStatus,
          ctaType: form.ctaType,
          externalLink: form.externalLink || undefined
        }
      });
      setSuccess(response.message ?? "Product created");
      setForm({
        categoryId: "",
        name: "",
        description: "",
        specifications: '{"material":"alloy"}',
        price: "",
        sku: "",
        tags: "",
        imageUrls: "",
        videoUrl: "",
        stockStatus: "IN_STOCK",
        ctaType: "ENQUIRE",
        externalLink: ""
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to create product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
      <div className="grid gap-4 md:grid-cols-2">
        <input value={form.name} onChange={(e) => update("name", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Product Name" />
        <input value={form.sku} onChange={(e) => update("sku", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="SKU" />
        <select value={form.categoryId} onChange={(e) => update("categoryId", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <input value={form.price} onChange={(e) => update("price", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Price" />
        <input value={form.tags} onChange={(e) => update("tags", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Tags (comma separated)" />
        <input value={form.imageUrls} onChange={(e) => update("imageUrls", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Image URLs (comma separated)" />
        <input value={form.videoUrl} onChange={(e) => update("videoUrl", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Video URL" />
        <input value={form.externalLink} onChange={(e) => update("externalLink", e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="External Link" />
        <textarea value={form.description} onChange={(e) => update("description", e.target.value)} className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder="Description" />
        <textarea value={form.specifications} onChange={(e) => update("specifications", e.target.value)} className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2" placeholder='Specifications JSON, e.g. {"material":"aluminium"}' />
      </div>
      <div className="mt-6">
        <FormMessage error={error} success={success} />
      </div>
      <button disabled={loading} className="mt-6 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
        {loading ? "Saving..." : "Save Product"}
      </button>
    </form>
  );
}

