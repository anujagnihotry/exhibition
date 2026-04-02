import { describe, expect, it } from "vitest";
import { featuredBrands } from "../lib/data";

describe("homepage seed data", () => {
  it("contains featured brands", () => {
    expect(featuredBrands.length).toBeGreaterThan(0);
  });
});
