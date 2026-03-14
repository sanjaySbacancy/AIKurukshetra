import { describe, expect, it } from "vitest";

import { filingSchema } from "@/lib/validations/filing";

describe("filing validation", () => {
  it("accepts a valid filing", () => {
    expect(
      filingSchema.safeParse({
        filing_ref: "FIL-2026-Q1",
        company_id: "11111111-1111-4111-8111-111111111111",
        jurisdiction_id: "22222222-2222-4222-8222-222222222222",
        period_start: "2026-01-01",
        period_end: "2026-03-31",
        due_date: "2026-04-20",
        notes: "Quarterly return",
      }).success,
    ).toBe(true);
  });

  it("rejects reversed periods", () => {
    expect(
      filingSchema.safeParse({
        filing_ref: "FIL-2026-Q1",
        company_id: "11111111-1111-4111-8111-111111111111",
        jurisdiction_id: "22222222-2222-4222-8222-222222222222",
        period_start: "2026-04-01",
        period_end: "2026-03-31",
        due_date: "2026-04-20",
      }).success,
    ).toBe(false);
  });
});
