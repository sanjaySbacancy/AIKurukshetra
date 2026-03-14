import { Badge } from "@/components/ui/badge";

export function FilingStatusBadge({ status }: { status: string }) {
  const variant =
    status === "accepted"
      ? "success"
      : status === "submitted" || status === "prepared"
        ? "info"
        : status === "rejected"
          ? "danger"
          : "warning";

  return <Badge variant={variant}>{status}</Badge>;
}
