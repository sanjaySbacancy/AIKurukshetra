import { z } from "zod";

export const filingSchema = z
  .object({
    filing_ref: z.string().trim().min(3, "Filing reference is required."),
    company_id: z.string().uuid("Select a company."),
    jurisdiction_id: z.string().uuid("Select a jurisdiction."),
    period_start: z.string().min(1, "Start date is required."),
    period_end: z.string().min(1, "End date is required."),
    due_date: z.string().min(1, "Due date is required."),
    notes: z.string().trim().max(500, "Notes must be under 500 characters.").optional(),
  })
  .refine((value) => new Date(value.period_start) <= new Date(value.period_end), {
    message: "End date must be on or after the start date.",
    path: ["period_end"],
  });

export type FilingInput = z.infer<typeof filingSchema>;
