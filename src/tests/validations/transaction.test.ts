import { describe, expect, it } from "vitest";

import { transactionSchema } from "@/lib/validations/transaction";

describe("transaction validation", () => {
  it("accepts a valid taxable transaction", () => {
    const result = transactionSchema.safeParse({
      transaction_ref: "TXN-999",
      company_id: "11111111-1111-4111-8111-111111111111",
      jurisdiction_id: "22222222-2222-4222-8222-222222222222",
      amount: 1000,
      currency: "USD",
      transaction_date: "2026-03-14",
      product_category: "general",
      description: "SaaS renewal",
      customer_name: "Acme",
      customer_email: "ap@acme.com",
      is_taxable: true,
      exemption_id: null,
      status: "pending",
    });

    expect(result.success).toBe(true);
  });

  it("rejects missing transaction reference", () => {
    const result = transactionSchema.safeParse({
      transaction_ref: "",
      company_id: "11111111-1111-4111-8111-111111111111",
      jurisdiction_id: "22222222-2222-4222-8222-222222222222",
      amount: 1000,
      currency: "USD",
      transaction_date: "2026-03-14",
      product_category: "general",
      description: "SaaS renewal",
      customer_name: "Acme",
      customer_email: "ap@acme.com",
      is_taxable: true,
      exemption_id: null,
      status: "pending",
    });

    expect(result.success).toBe(false);
  });
});
