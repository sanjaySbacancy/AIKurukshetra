import { describe, expect, it } from "vitest";

import { loginSchema, registerSchema } from "@/lib/validations/auth";

describe("auth validation", () => {
  it("accepts valid login credentials", () => {
    expect(
      loginSchema.safeParse({
        email: "finance@example.com",
        password: "password123",
      }).success,
    ).toBe(true);
  });

  it("rejects mismatched confirmation password", () => {
    const result = registerSchema.safeParse({
      full_name: "Alex Carter",
      email: "finance@example.com",
      password: "password123",
      confirmPassword: "password124",
    });

    expect(result.success).toBe(false);
  });
});
