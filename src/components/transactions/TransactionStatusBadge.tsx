import { Badge } from "@/components/ui/badge";
import type { TransactionStatus } from "@/types";

export function TransactionStatusBadge({ status }: { status: TransactionStatus | string }) {
  const variant =
    status === "filed"
      ? "success"
      : status === "pending"
        ? "warning"
        : status === "voided"
          ? "danger"
          : "info";

  return <Badge variant={variant}>{status}</Badge>;
}
