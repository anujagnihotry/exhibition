import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";
import { created, ok } from "../../utils/api.js";
import { createSubscriptionOrder } from "../../services/payment.service.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";

const router = Router();

const checkoutSchema = z.object({
  tier: z.enum(["FREE", "PREMIUM"])
});

router.get("/plans", async (_req, res) => {
  return ok(res, [
    { id: "FREE", name: "Free", amount: 0, features: ["Single booth", "Up to 10 products", "Basic analytics"] },
    { id: "PREMIUM", name: "Premium", amount: 499900, features: ["Unlimited products", "Featured listings", "Advanced analytics"] }
  ]);
});

router.post("/checkout", requireAuth, requireRole("VENDOR"), validate(checkoutSchema), async (req, res) => {
  const vendor = await prisma.vendor.findUnique({ where: { userId: req.user!.userId } });
  if (!vendor) {
    return res.status(404).json({ success: false, message: "Vendor profile not found" });
  }

  const order = await createSubscriptionOrder(vendor.id, req.body.tier);
  const subscription = await prisma.subscription.upsert({
    where: { vendorId: vendor.id },
    update: {
      tier: req.body.tier,
      razorpayOrderId: order.orderId
    },
    create: {
      vendorId: vendor.id,
      tier: req.body.tier,
      razorpayOrderId: order.orderId
    }
  });

  return created(res, { order, subscription }, "Checkout created");
});

router.post("/webhook", async (_req, res) => {
  return ok(res, { received: true }, "Webhook received");
});

export const subscriptionsRouter = router;

