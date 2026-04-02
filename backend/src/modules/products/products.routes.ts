import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";
import { created, ok } from "../../utils/api.js";
import { slugify } from "../../utils/slug.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";

const router = Router();

const productSchema = z.object({
  vendorId: z.string(),
  categoryId: z.string().optional(),
  name: z.string().min(2),
  description: z.string().min(10),
  specifications: z.record(z.any()),
  price: z.number().optional(),
  sku: z.string().min(3),
  tags: z.array(z.string()).default([]),
  imageUrls: z.array(z.string()).default([]),
  videoUrl: z.string().url().optional(),
  stockStatus: z.string().default("IN_STOCK"),
  ctaType: z.enum(["BUY_NOW", "ENQUIRE", "EXTERNAL"]).default("ENQUIRE"),
  externalLink: z.string().url().optional(),
  featured: z.boolean().optional()
});

router.post("/", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), validate(productSchema), async (req, res) => {
  const product = await prisma.product.create({
    data: {
      ...req.body,
      slug: slugify(`${req.body.name}-${req.body.sku}`)
    }
  });
  return created(res, product, "Product created");
});

router.get("/", async (req, res) => {
  const search = req.query.search?.toString();
  const categoryId = req.query.categoryId?.toString();
  const vendorId = req.query.vendorId?.toString();

  const products = await prisma.product.findMany({
    where: {
      categoryId: categoryId || undefined,
      vendorId: vendorId || undefined,
      OR: search
        ? [
            { name: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
            { tags: { has: search } }
          ]
        : undefined
    },
    include: { vendor: true, category: true }
  });

  return ok(res, products);
});

router.get("/:slug", async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { slug: String(req.params.slug) },
    include: { vendor: true, category: true }
  });
  return ok(res, product);
});

router.patch("/:id", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), validate(productSchema.partial()), async (req, res) => {
  const product = await prisma.product.update({
    where: { id: String(req.params.id) },
    data: req.body
  });
  return ok(res, product, "Product updated");
});

router.delete("/:id", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), async (req, res) => {
  await prisma.product.delete({ where: { id: String(req.params.id) } });
  return ok(res, {}, "Product deleted");
});

export const productsRouter = router;
