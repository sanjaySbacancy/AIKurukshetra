import { z } from "zod";

import { EXEMPTION_TYPES } from "@/lib/constants";

export const exemptionSchema = z.object({
  certificate_number: z.string().trim().min(3, "Certificate number is required."),
  company_id: z.string().uuid("Select a company."),
  customer_name: z.string().trim().min(2, "Customer name is required."),
  customer_email: z.email("Enter a valid customer email.").trim().optional().or(z.literal("")),
  jurisdiction_id: z.string().uuid("Select a jurisdiction."),
  exemption_type: z.enum(EXEMPTION_TYPES),
  issue_date: z.string().min(1, "Issue date is required."),
  expiry_date: z.string().optional(),
  notes: z.string().trim().max(500, "Notes must be under 500 characters.").optional(),
});

export type ExemptionInput = z.infer<typeof exemptionSchema>;
