import { z } from "zod";

export const LEAD_STATUSES = ["New", "Contacted", "Closed"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const leadInputSchema = z.object({
  name: z.string().trim().min(1).max(100),
  contact_info: z.string().trim().min(3).max(150),
  service: z.string().trim().min(1).max(120),
  budget: z.string().trim().min(1).max(60),
  details: z.string().trim().min(1).max(1500),
  // Hidden field a person leaves empty; bots fill it.
  trap: z.string().max(200).optional(),
});
export type LeadInput = z.infer<typeof leadInputSchema>;

export const leadStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(LEAD_STATUSES),
});

export const leadIdSchema = z.object({ id: z.string().uuid() });

export type Lead = {
  id: string;
  name: string;
  contact_info: string;
  service: string;
  budget: string;
  details: string;
  status: string;
  created_at: string;
};
