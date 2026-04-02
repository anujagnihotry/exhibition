import { Router } from "express";
import { prisma } from "../../lib/prisma.js";
import { ok } from "../../utils/api.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";

const router = Router();

router.use(requireAuth, requireRole("SUPER_ADMIN"));

router.get("/dashboard", async (_req, res) => {
  const [users, vendors, products, leads, exhibitions] = await Promise.all([
    prisma.user.count(),
    prisma.vendor.count(),
    prisma.product.count(),
    prisma.lead.count(),
    prisma.exhibition.count()
  ]);
  return ok(res, { users, vendors, products, leads, exhibitions });
});

router.get("/vendors", async (_req, res) => {
  const vendors = await prisma.vendor.findMany({ include: { user: true, category: true } });
  return ok(res, vendors);
});

router.get("/users", async (_req, res) => {
  const users = await prisma.user.findMany({ include: { vendor: true } });
  return ok(res, users);
});

router.get("/products", async (_req, res) => {
  const products = await prisma.product.findMany({ include: { vendor: true, category: true } });
  return ok(res, products);
});

export const adminRouter = router;

