export async function createSubscriptionOrder(vendorId: string, plan: "FREE" | "PREMIUM") {
  return {
    orderId: `order_${vendorId}_${plan}_${Date.now()}`,
    amount: plan === "PREMIUM" ? 499900 : 0,
    currency: "INR"
  };
}

