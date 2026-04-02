import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";
import { created, ok } from "../../utils/api.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";

const router = Router();

const eventSchema = z.object({
  vendorId: z.string().optional(),
  exhibitionId: z.string().optional(),
  productId: z.string().optional(),
  type: z.enum(["BOOTH_VISIT", "PRODUCT_VIEW", "LEAD_CREATED", "APPOINTMENT_BOOKED"]),
  metadata: z.record(z.any()).optional()
});

router.post("/events", validate(eventSchema), async (req, res) => {
  const event = await prisma.analytics.create({ data: req.body });
  return created(res, event, "Event tracked");
});

router.get("/summary", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), async (req, res) => {
  const vendor = await prisma.vendor.findUnique({ where: { userId: req.user!.userId } });
  const where = req.user!.role === "SUPER_ADMIN" ? {} : { vendorId: vendor?.id };
  const [events, leads, products, exhibitions] = await Promise.all([
    prisma.analytics.groupBy({ by: ["type"], where, _count: { _all: true } }),
    prisma.lead.count({ where: req.user!.role === "SUPER_ADMIN" ? {} : { vendorId: vendor?.id } }),
    prisma.product.count({ where: req.user!.role === "SUPER_ADMIN" ? {} : { vendorId: vendor?.id } }),
    prisma.exhibition.count({ where: req.user!.role === "SUPER_ADMIN" ? {} : { vendorId: vendor?.id } })
  ]);
  return ok(res, { events, leads, products, exhibitions });
});

export const analyticsRouter = router;

