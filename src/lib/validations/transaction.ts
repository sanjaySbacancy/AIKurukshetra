import { z } from "zod";

import { PRODUCT_CATEGORIES, TRANSACTION_STATUSES } from "@/lib/constants";

export const transactionSchema = z.object({
  transaction_ref: z.string().trim().min(3, "Reference is required."),
  company_id: z.string().uuid("Select a company."),
  jurisdiction_id: z.string().uuid("Select a jurisdiction."),
  amount: z.number().positive("Amount must be greater than zero."),
  currency: z.string().trim().length(3, "Currency must be a 3-letter code."),
  transaction_date: z.string().min(1, "Transaction date is required."),
  product_category: z.enum(PRODUCT_CATEGORIES),
  description: z.string().trim().min(4, "Description is required."),
  customer_name: z.string().trim().min(2, "Customer name is required."),
  customer_email: z.email("Enter a valid customer email.").trim().optional().or(z.literal("")),
  is_taxable: z.boolean(),
  exemption_id: z.string().uuid().optional().nullable(),
  status: z.enum(TRANSACTION_STATUSES),
});

export type TransactionInput = z.input<typeof transactionSchema>;
