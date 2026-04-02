import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  mobile: z.string().min(10).optional()
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const otpRequestSchema = z.object({
  mobile: z.string().min(10)
});

export const otpVerifySchema = z.object({
  mobile: z.string().min(10),
  code: z.string().length(6)
});

export const emailVerifySchema = z.object({
  email: z.string().email(),
  code: z.string().length(6)
});

export const resetPasswordSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6),
  password: z.string().min(8)
});
