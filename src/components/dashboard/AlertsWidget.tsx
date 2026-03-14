import { AlertTriangle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Alert = Database["public"]["Tables"]["compliance_alerts"]["Row"];

export function AlertsWidget({ alerts }: { alerts: Alert[] }) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[var(--color-ink-900)]">Open alerts</h2>
        <AlertTriangle className="h-5 w-5 text-[var(--color-warning-700)]" />
      </div>
      <div className="space-y-3">
        {alerts.slice(0, 4).map((alert) => (
          <div
            key={alert.id}
            className="rounded-2xl border border-[var(--color-border)] bg-white/70 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-[var(--color-ink-900)]">{alert.title}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--color-ink-600)]">
                  {alert.message}
                </p>
              </div>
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
            {alert.due_date ? (
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[var(--color-ink-500)]">
                Due {formatDate(alert.due_date)}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}
