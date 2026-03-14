import { describe, expect, it } from "vitest";

import { formatCurrency, formatDate, formatPercent } from "@/lib/utils";

describe("utils", () => {
  it("formats currency", () => {
    expect(formatCurrency(1200)).toContain("$1,200");
  });

  it("formats percent", () => {
    expect(formatPercent(7.25)).toBe("7.25%");
  });

  it("formats dates", () => {
    expect(formatDate("2026-03-14")).toBe("Mar 14, 2026");
  });
});
