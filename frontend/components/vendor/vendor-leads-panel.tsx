"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/use-auth";
import { apiFetch, apiUrl } from "../../services/api";

interface Lead {
  id: string;
  name: string;
  email: string;
  company?: string | null;
  status: string;
  product?: { name: string } | null;
}

export function VendorLeadsPanel() {
  const { tokens } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!tokens?.accessToken) {
      return;
    }

    void apiFetch<Lead[]>("/leads", { token: tokens.accessToken })
      .then(setLeads)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Unable to load leads"));
  }, [tokens]);

  async function exportCsv() {
    if (!tokens?.accessToken) {
      return;
    }

    const response = await fetch(`${apiUrl}/leads/export`, {
      headers: {
        Authorization: `Bearer ${tokens.accessToken}`
      }
    });
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "leads.csv";
    anchor.click();
    window.URL.revokeObjectURL(url);
  }

  return (
    <div className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-3xl text-pine">Lead Inbox</h2>
        <button onClick={exportCsv} className="rounded-full bg-pine px-5 py-3 text-sm font-semibold text-white">
          Export CSV
        </button>
      </div>
      {error ? <p className="mt-4 text-sm text-rose-600">{error}</p> : null}
      <div className="mt-6 space-y-3">
        {leads.map((lead) => (
          <div key={lead.id} className="rounded-[1.5rem] bg-white/70 p-5">
            <p className="font-semibold">{lead.name}</p>
            <p className="mt-1 text-sm text-slate-600">{lead.company || lead.email}</p>
            <p className="mt-3 text-sm text-slate-700">Interest: {lead.product?.name ?? "Booth inquiry"}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-coral">{lead.status}</p>
          </div>
        ))}
        {!leads.length && !error ? <p className="text-sm text-slate-600">No leads yet.</p> : null}
      </div>
    </div>
  );
}

