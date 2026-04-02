import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";
import { created, ok } from "../../utils/api.js";
import { slugify } from "../../utils/slug.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";

const router = Router();

const vendorSchema = z.object({
  brandName: z.string().min(2),
  logoUrl: z.string().url().optional(),
  description: z.string().min(10),
  contactEmail: z.string().email(),
  contactPhone: z.string().min(10),
  websiteUrl: z.string().url().optional(),
  address: z.string().optional(),
  categoryId: z.string().optional()
});

router.post("/", requireAuth, requireRole("VENDOR"), validate(vendorSchema), async (req, res) => {
  const vendor = await prisma.vendor.create({
    data: {
      ...req.body,
      userId: req.user!.userId,
      slug: slugify(req.body.brandName)
    }
  });

  await prisma.subscription.create({
    data: {
      vendorId: vendor.id,
      tier: "FREE"
    }
  });

  return created(res, vendor, "Vendor profile submitted");
});

router.get("/", async (_req, res) => {
  const vendors = await prisma.vendor.findMany({
    where: { status: "APPROVED" },
    include: { category: true, exhibitions: true }
  });
  return ok(res, vendors);
});

router.get("/dashboard/overview", requireAuth, requireRole("VENDOR"), async (req, res) => {
  const vendor = await prisma.vendor.findUnique({
    where: { userId: req.user!.userId },
    include: {
      products: true,
      exhibitions: true,
      leads: true,
      subscription: true
    }
  });
  return ok(res, vendor);
});

router.get("/:slug", async (req, res) => {
  const vendor = await prisma.vendor.findUnique({
    where: { slug: String(req.params.slug) },
    include: { products: true, exhibitions: true, category: true, subscription: true }
  });
  return ok(res, vendor);
});

router.patch("/:id", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), validate(vendorSchema.partial()), async (req, res) => {
  const vendor = await prisma.vendor.update({
    where: { id: String(req.params.id) },
    data: req.body
  });
  return ok(res, vendor, "Vendor updated");
});

router.patch("/:id/status", requireAuth, requireRole("SUPER_ADMIN"), async (req, res) => {
  const vendor = await prisma.vendor.update({
    where: { id: String(req.params.id) },
    data: {
      status: req.body.status,
      rejectionReason: req.body.rejectionReason,
      approvedAt: req.body.status === "APPROVED" ? new Date() : null
    }
  });
  return ok(res, vendor, "Vendor status updated");
});

export const vendorsRouter = router;
