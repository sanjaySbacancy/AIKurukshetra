export const PRODUCT_CATEGORIES = [
  "general",
  "saas",
  "digital",
  "services",
] as const;

export const USER_ROLES = ["admin", "accountant", "viewer"] as const;
export const TRANSACTION_STATUSES = [
  "pending",
  "calculated",
  "filed",
  "voided",
] as const;
export const FILING_STATUSES = [
  "draft",
  "prepared",
  "submitted",
  "accepted",
  "rejected",
] as const;
export const EXEMPTION_TYPES = [
  "resale",
  "government",
  "nonprofit",
  "other",
] as const;
export const EXEMPTION_STATUSES = ["active", "expired", "revoked"] as const;
