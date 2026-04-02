import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";
import { created, ok } from "../../utils/api.js";
import { slugify } from "../../utils/slug.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";

const router = Router();

const categorySchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  parentId: z.string().optional()
});

router.get("/", async (_req, res) => {
  const categories = await prisma.category.findMany({ include: { children: true } });
  return ok(res, categories);
});

router.post("/", requireAuth, requireRole("SUPER_ADMIN"), validate(categorySchema), async (req, res) => {
  const category = await prisma.category.create({
    data: {
      ...req.body,
      slug: slugify(req.body.name)
    }
  });
  return created(res, category, "Category created");
});

router.patch("/:id", requireAuth, requireRole("SUPER_ADMIN"), validate(categorySchema.partial()), async (req, res) => {
  const category = await prisma.category.update({
    where: { id: String(req.params.id) },
    data: req.body
  });
  return ok(res, category, "Category updated");
});

export const categoriesRouter = router;
