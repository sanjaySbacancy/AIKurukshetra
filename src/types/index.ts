export type UserRole = "admin" | "accountant" | "viewer";
export type TransactionStatus = "pending" | "calculated" | "filed" | "voided";
export type FilingStatus =
  | "draft"
  | "prepared"
  | "submitted"
  | "accepted"
  | "rejected";
export type ExemptionType = "resale" | "government" | "nonprofit" | "other";
export type ExemptionStatus = "active" | "expired" | "revoked";

export interface DashboardStats {
  totalTransactions: number;
  totalTaxCollected: number;
  pendingFilings: number;
  activeAlerts: number;
}

export interface ActionResult<T = undefined> {
  success?: boolean;
  data?: T;
  message?: string;
  error?: {
    _form?: string[];
    [key: string]: string[] | undefined;
  };
}
