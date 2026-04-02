import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";
import { created, ok } from "../../utils/api.js";
import { slugify } from "../../utils/slug.js";
import { requireAuth, requireRole } from "../../middlewares/auth.js";
import { validate } from "../../middlewares/validate.js";

const router = Router();

const exhibitionSchema = z.object({
  vendorId: z.string(),
  title: z.string().min(2),
  summary: z.string().min(10),
  bannerUrl: z.string().url().optional(),
  themeJson: z.record(z.any()).default({}),
  introVideoUrl: z.string().url().optional(),
  catalogUrl: z.string().url().optional(),
  featuredProductIds: z.array(z.string()).default([]),
  published: z.boolean().default(false)
});

const appointmentSchema = z.object({
  exhibitionId: z.string(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  scheduledFor: z.string(),
  notes: z.string().optional()
});

router.post("/", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), validate(exhibitionSchema), async (req, res) => {
  const exhibition = await prisma.exhibition.create({
    data: {
      ...req.body,
      slug: slugify(req.body.title)
    }
  });
  return created(res, exhibition, "Exhibition created");
});

router.get("/", async (_req, res) => {
  const exhibitions = await prisma.exhibition.findMany({
    where: { published: true },
    include: { vendor: true }
  });
  return ok(res, exhibitions);
});

router.get("/:slug", async (req, res) => {
  const exhibition = await prisma.exhibition.findUnique({
    where: { slug: String(req.params.slug) },
    include: {
      vendor: true,
      appointments: true,
      leads: true
    }
  });
  return ok(res, exhibition);
});

router.patch("/:id", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), validate(exhibitionSchema.partial()), async (req, res) => {
  const exhibition = await prisma.exhibition.update({
    where: { id: String(req.params.id) },
    data: req.body
  });
  return ok(res, exhibition, "Exhibition updated");
});

router.post("/:id/appointments", requireAuth, validate(appointmentSchema.omit({ exhibitionId: true })), async (req, res) => {
  const appointment = await prisma.appointment.create({
    data: {
      exhibitionId: String(req.params.id),
      bookedById: req.user!.userId,
      ...req.body,
      scheduledFor: new Date(req.body.scheduledFor)
    }
  });
  return created(res, appointment, "Appointment booked");
});

router.get("/:id/appointments", requireAuth, requireRole("VENDOR", "SUPER_ADMIN"), async (req, res) => {
  const appointments = await prisma.appointment.findMany({
    where: { exhibitionId: String(req.params.id) }
  });
  return ok(res, appointments);
});

export const exhibitionsRouter = router;
