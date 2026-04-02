import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../utils/jwt.js";

interface TokenPayload {
  userId: string;
  role: "SUPER_ADMIN" | "VENDOR" | "VISITOR";
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : req.cookies.accessToken;

  if (!token) {
    return res.status(401).json({ success: false, message: "Authentication required" });
  }

  try {
    req.user = verifyAccessToken<TokenPayload>(token);
    return next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}

export function requireRole(...roles: Array<"SUPER_ADMIN" | "VENDOR" | "VISITOR">) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: "Insufficient permissions" });
    }

    return next();
  };
}

