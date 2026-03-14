import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Alert = Database["public"]["Tables"]["compliance_alerts"]["Row"];

export function AlertCard({ alert }: { alert: Alert }) {
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--color-ink-900)]">{alert.title}</h3>
        <Badge
          variant={
            alert.severity === "critical"
              ? "danger"
              : alert.severity === "warning"
                ? "warning"
                : "info"
          }
        >
          {alert.severity}
        </Badge>
      </div>
      <p className="text-sm leading-7 text-[var(--color-ink-600)]">{alert.message}</p>
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-500)]">
        {alert.due_date ? `Due ${formatDate(alert.due_date)}` : "No due date"}
      </p>
    </Card>
  );
}
