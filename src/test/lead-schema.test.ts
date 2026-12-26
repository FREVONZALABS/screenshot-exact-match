import { describe, expect, it } from "vitest";

import { leadInputSchema, leadStatusSchema } from "@/lib/lead-schema";

const valid = {
  name: "Asha",
  contact_info: "asha@example.com",
  service: "Custom Business Websites",
  budget: "₹20,000 – ₹45,000",
  details: "A site for my studio.",
};

describe("project inquiry rules", () => {
  it("accepts a complete inquiry", () => {
    expect(leadInputSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an inquiry with a missing field", () => {
    expect(leadInputSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(leadInputSchema.safeParse({ ...valid, details: "" }).success).toBe(false);
  });
  it("only lets a lead be New, Contacted or Closed", () => {
    const id = "3f2b1c9e-8a4d-4e6f-9b1a-2c3d4e5f6a7b";
    expect(leadStatusSchema.safeParse({ id, status: "Contacted" }).success).toBe(true);
    expect(leadStatusSchema.safeParse({ id, status: "Closed" }).success).toBe(true);
    expect(leadStatusSchema.safeParse({ id, status: "Spam" }).success).toBe(false);
  });
});
