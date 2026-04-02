import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";
import { created, ok } from "../../utils/api.js";
import { toCsv } from "../../utils/csv.js";
import { sendEmail } from "../../services/email.service.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";

const router = Router();

const leadSchema = z.object({
  vendorId: z.string(),
  productId: z.string().optional(),
  exhibitionId: z.string().optional(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(5)
});

router.post("/", validate(leadSchema), async (req, res) => {
  const lead = await prisma.lead.create({
    data: {
      ...req.body,
      userId: req.user?.userId
    }
  });

  const vendor = await prisma.vendor.findUnique({ where: { id: req.body.vendorId } });
  if (vendor) {
    await sendEmail(vendor.contactEmail, "New lead received", `Lead from ${lead.name}: ${lead.message}`);
  }

  await prisma.analytics.create({
    data: {
      vendorId: req.body.vendorId,
      productId: req.body.productId,
      exhibitionId: req.body.exhibitionId,
      type: "LEAD_CREATED",
      metadata: { email: req.body.email }
    }
  });

  return created(res, lead, "Lead submitted");
});

router.get("/", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), async (req, res) => {
  const vendor = await prisma.vendor.findUnique({ where: { userId: req.user!.userId } });
  const leads = await prisma.lead.findMany({
    where: req.user!.role === "SUPER_ADMIN" ? {} : { vendorId: vendor?.id },
    include: { product: true, exhibition: true }
  });
  return ok(res, leads);
});

router.get("/export", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), async (req, res) => {
  const vendor = await prisma.vendor.findUnique({ where: { userId: req.user!.userId } });
  const leads = await prisma.lead.findMany({
    where: req.user!.role === "SUPER_ADMIN" ? {} : { vendorId: vendor?.id }
  });
  const csv = toCsv(leads as unknown as Record<string, unknown>[]);
  res.header("Content-Type", "text/csv");
  res.attachment("leads.csv");
  return res.send(csv);
});

export const leadsRouter = router;

