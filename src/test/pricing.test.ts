import { describe, expect, it } from "vitest";

import { PLANS, planPrice } from "@/lib/pricing";

const price = (id: string, currency: "INR" | "USD") => {
  const plan = PLANS.find((p) => p.id === id);
  if (!plan) throw new Error(`missing plan ${id}`);
  return planPrice(plan, currency);
};

describe("plan prices", () => {
  it("shows Starter as ₹19,999 or $299", () => {
    expect(price("starter", "INR")).toBe("₹19,999");
    expect(price("starter", "USD")).toBe("$299");
  });
  it("shows Growth Pro as ₹44,999 or $699 and marks it most popular", () => {
    expect(price("growth", "INR")).toBe("₹44,999");
    expect(price("growth", "USD")).toBe("$699");
    expect(PLANS.filter((p) => p.popular).map((p) => p.id)).toEqual(["growth"]);
  });
  it("shows Enterprise / SaaS as ₹89,999 or $1,499", () => {
    expect(price("enterprise", "INR")).toBe("₹89,999");
    expect(price("enterprise", "USD")).toBe("$1,499");
  });
});
