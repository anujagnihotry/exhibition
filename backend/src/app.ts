import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { vendorsRouter } from "./modules/vendors/vendors.routes.js";
import { productsRouter } from "./modules/products/products.routes.js";
import { exhibitionsRouter } from "./modules/exhibitions/exhibitions.routes.js";
import { categoriesRouter } from "./modules/categories/categories.routes.js";
import { leadsRouter } from "./modules/leads/leads.routes.js";
import { analyticsRouter } from "./modules/analytics/analytics.routes.js";
import { subscriptionsRouter } from "./modules/subscriptions/subscriptions.routes.js";
import { adminRouter } from "./modules/admin/admin.routes.js";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.APP_URL,
    credentials: true
  })
);
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ success: true, service: "backend", status: "ok" });
});

app.use("/api/auth", authRouter);
app.use("/api/vendors", vendorsRouter);
app.use("/api/products", productsRouter);
app.use("/api/exhibitions", exhibitionsRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/leads", leadsRouter);
app.use("/api/analytics", analyticsRouter);
app.use("/api/subscriptions", subscriptionsRouter);
app.use("/api/admin", adminRouter);

app.use(errorHandler);

