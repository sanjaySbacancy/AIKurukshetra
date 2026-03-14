import { Badge } from "@/components/ui/badge";

export function ExemptionStatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant={
        status === "active" ? "success" : status === "expired" ? "warning" : "danger"
      }
    >
      {status}
    </Badge>
  );
}
