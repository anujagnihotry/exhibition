import { describe, expect, it } from "vitest";
import { generateOtp } from "../../utils/otp.js";
import { slugify } from "../../utils/slug.js";

describe("utility helpers", () => {
  it("creates a six digit OTP", () => {
    expect(generateOtp()).toHaveLength(6);
  });

  it("slugifies brand names", () => {
    expect(slugify("Acme Expo Booth")).toBe("acme-expo-booth");
  });
});
