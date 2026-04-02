"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/use-auth";
import { apiFetch, apiRequest } from "../../services/api";
import { FormMessage } from "../form-message";

interface Plan {
  id: "FREE" | "PREMIUM";
  name: string;
  amount: number;
  features: string[];
}

export function VendorSubscriptionCards() {
  const { tokens } = useAuth();
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loadingPlan, setLoadingPlan] = useState<string>("");

  useEffect(() => {
    void apiFetch<Plan[]>("/subscriptions/plans")
      .then(setPlans)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Unable to load plans"));
  }, []);

  async function choosePlan(id: "FREE" | "PREMIUM") {
    if (!tokens?.accessToken) {
      setError("Please login as a vendor first.");
      return;
    }

    setLoadingPlan(id);
    setError("");
    setSuccess("");
    try {
      const response = await apiRequest<{ order: { orderId: string } }>("/subscriptions/checkout", {
        method: "POST",
        token: tokens.accessToken,
        body: { tier: id }
      });
      setSuccess(response.message ? `${response.message}. Order: ${response.data.order.orderId}` : "Plan selected");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to choose plan");
    } finally {
      setLoadingPlan("");
    }
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {(plans ?? []).map((plan) => (
        <div key={plan.id} className="glass rounded-[2rem] border border-white/70 p-8 shadow-panel">
          <p className="text-sm uppercase tracking-[0.18em] text-slate-500">{plan.name}</p>
          <p className="mt-3 font-display text-5xl text-pine">₹{(plan.amount / 100).toLocaleString("en-IN")}</p>
          <div className="mt-5 space-y-2 text-sm text-slate-600">
            {plan.features.map((feature) => (
              <p key={feature}>{feature}</p>
            ))}
          </div>
          <button onClick={() => choosePlan(plan.id)} className="mt-6 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
            {loadingPlan === plan.id ? "Processing..." : `Choose ${plan.name}`}
          </button>
        </div>
      ))}
      <div className="md:col-span-2">
        <FormMessage error={error} success={success} />
      </div>
    </div>
  );
}
