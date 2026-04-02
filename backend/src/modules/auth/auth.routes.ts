import { Router } from "express";
import { prisma } from "../../lib/prisma.js";
import { created, ok } from "../../utils/api.js";
import { comparePassword, hashPassword } from "../../utils/password.js";
import { generateOtp } from "../../utils/otp.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../../utils/jwt.js";
import { sendEmail } from "../../services/email.service.js";
import { sendSmsOtp } from "../../services/sms.service.js";
import { validate } from "../../middlewares/validate.js";
import { requireAuth } from "../../middlewares/auth.js";
import {
  emailVerifySchema,
  forgotPasswordSchema,
  loginSchema,
  otpRequestSchema,
  otpVerifySchema,
  resetPasswordSchema,
  signupSchema
} from "./auth.schemas.js";

const router = Router();

async function issueTokens(userId: string, role: "SUPER_ADMIN" | "VENDOR" | "VISITOR") {
  const accessToken = signAccessToken({ userId, role });
  const refreshToken = signRefreshToken({ userId, role });
  await prisma.refreshToken.create({
    data: {
      userId,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }
  });
  return { accessToken, refreshToken };
}

router.post("/signup", validate(signupSchema), async (req, res) => {
  const passwordHash = await hashPassword(req.body.password);
  const user = await prisma.user.create({
    data: {
      name: req.body.name,
      email: req.body.email,
      passwordHash,
      mobile: req.body.mobile,
      role: req.body.role ?? "VISITOR"
    }
  });

  const code = generateOtp();
  await prisma.oTP.create({
    data: {
      userId: user.id,
      email: user.email,
      code,
      purpose: "EMAIL_VERIFICATION",
      expiresAt: new Date(Date.now() + 10 * 60 * 1000)
    }
  });

  await sendEmail(user.email, "Verify your email", `Your verification code is ${code}`);
  const tokens = await issueTokens(user.id, user.role);
  return created(res, { user, tokens }, "Account created");
});

router.post("/login", validate(loginSchema), async (req, res) => {
  const user = await prisma.user.findUnique({ where: { email: req.body.email } });

  if (!user?.passwordHash || !(await comparePassword(req.body.password, user.passwordHash))) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  const tokens = await issueTokens(user.id, user.role);
  return ok(res, { user, tokens }, "Login successful");
});

router.post("/mobile-login/request", validate(otpRequestSchema), async (req, res) => {
  const code = generateOtp();
  await prisma.oTP.create({
    data: {
      mobile: req.body.mobile,
      code,
      purpose: "LOGIN",
      expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    }
  });
  await sendSmsOtp(req.body.mobile, `Your Exhibition OTP is ${code}`);
  return ok(res, { mobile: req.body.mobile }, "OTP sent");
});

router.post("/mobile-login/verify", validate(otpVerifySchema), async (req, res) => {
  const otp = await prisma.oTP.findFirst({
    where: {
      mobile: req.body.mobile,
      code: req.body.code,
      purpose: "LOGIN",
      consumedAt: null,
      expiresAt: { gt: new Date() }
    }
  });

  if (!otp) {
    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }

  let user = await prisma.user.findUnique({ where: { mobile: req.body.mobile } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        name: `Visitor ${req.body.mobile.slice(-4)}`,
        email: `visitor-${Date.now()}@example.com`,
        mobile: req.body.mobile,
        isMobileVerified: true
      }
    });
  }

  await prisma.oTP.update({ where: { id: otp.id }, data: { consumedAt: new Date() } });
  const tokens = await issueTokens(user.id, user.role);
  return ok(res, { user, tokens }, "Mobile login successful");
});

router.post("/verify-email", validate(emailVerifySchema), async (req, res) => {
  const otp = await prisma.oTP.findFirst({
    where: {
      email: req.body.email,
      code: req.body.code,
      purpose: "EMAIL_VERIFICATION",
      consumedAt: null,
      expiresAt: { gt: new Date() }
    }
  });

  if (!otp) {
    return res.status(400).json({ success: false, message: "Invalid verification code" });
  }

  await prisma.user.update({
    where: { email: req.body.email },
    data: { isEmailVerified: true, emailVerificationAt: new Date() }
  });
  await prisma.oTP.update({ where: { id: otp.id }, data: { consumedAt: new Date() } });
  return ok(res, { email: req.body.email }, "Email verified");
});

router.post("/forgot-password", validate(forgotPasswordSchema), async (req, res) => {
  const user = await prisma.user.findUnique({ where: { email: req.body.email } });
  if (!user) {
    return ok(res, {}, "If the account exists, a reset code has been sent");
  }

  const code = generateOtp();
  await prisma.oTP.create({
    data: {
      userId: user.id,
      email: user.email,
      code,
      purpose: "PASSWORD_RESET",
      expiresAt: new Date(Date.now() + 10 * 60 * 1000)
    }
  });
  await sendEmail(user.email, "Reset your password", `Your reset code is ${code}`);
  return ok(res, {}, "If the account exists, a reset code has been sent");
});

router.post("/reset-password", validate(resetPasswordSchema), async (req, res) => {
  const otp = await prisma.oTP.findFirst({
    where: {
      email: req.body.email,
      code: req.body.code,
      purpose: "PASSWORD_RESET",
      consumedAt: null,
      expiresAt: { gt: new Date() }
    }
  });

  if (!otp) {
    return res.status(400).json({ success: false, message: "Invalid reset code" });
  }

  await prisma.user.update({
    where: { email: req.body.email },
    data: { passwordHash: await hashPassword(req.body.password) }
  });
  await prisma.oTP.update({ where: { id: otp.id }, data: { consumedAt: new Date() } });
  return ok(res, {}, "Password reset successful");
});

router.post("/refresh", async (req, res) => {
  const incoming = req.body.refreshToken;
  const tokenRecord = await prisma.refreshToken.findUnique({ where: { token: incoming } });

  if (!tokenRecord || tokenRecord.revokedAt || tokenRecord.expiresAt < new Date()) {
    return res.status(401).json({ success: false, message: "Refresh token invalid" });
  }

  const payload = verifyRefreshToken<{ userId: string; role: "SUPER_ADMIN" | "VENDOR" | "VISITOR" }>(incoming);
  const tokens = await issueTokens(payload.userId, payload.role);
  await prisma.refreshToken.update({ where: { id: tokenRecord.id }, data: { revokedAt: new Date() } });
  return ok(res, tokens, "Token refreshed");
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.userId },
    include: { vendor: true }
  });
  return ok(res, user);
});

export const authRouter = router;
