import { describe, expect, it } from "vitest";

import { exemptionSchema } from "@/lib/validations/exemption";

describe("exemption validation", () => {
  it("accepts a valid certificate", () => {
    expect(
      exemptionSchema.safeParse({
        certificate_number: "EXM-100",
        company_id: "11111111-1111-4111-8111-111111111111",
        customer_name: "Acme",
        customer_email: "tax@acme.com",
        jurisdiction_id: "22222222-2222-4222-8222-222222222222",
        exemption_type: "resale",
        issue_date: "2026-03-14",
        expiry_date: "2027-03-14",
        notes: "Active resale cert",
      }).success,
    ).toBe(true);
  });

  it("rejects invalid email", () => {
    expect(
      exemptionSchema.safeParse({
        certificate_number: "EXM-100",
        company_id: "11111111-1111-4111-8111-111111111111",
        customer_name: "Acme",
        customer_email: "bad-email",
        jurisdiction_id: "22222222-2222-4222-8222-222222222222",
        exemption_type: "resale",
        issue_date: "2026-03-14",
      }).success,
    ).toBe(false);
  });
});
