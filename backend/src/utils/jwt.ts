import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function signAccessToken(payload: object): string {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: env.JWT_ACCESS_EXPIRES_IN as jwt.SignOptions["expiresIn"] });
}

export function signRefreshToken(payload: object): string {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRES_IN as jwt.SignOptions["expiresIn"] });
}

export function verifyAccessToken<T>(token: string): T {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as T;
}

export function verifyRefreshToken<T>(token: string): T {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as T;
}
