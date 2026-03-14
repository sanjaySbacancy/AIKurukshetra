import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Alert = Database["public"]["Tables"]["compliance_alerts"]["Row"];

export function ComplianceCalendar({ alerts }: { alerts: Alert[] }) {
  return (
    <Card className="space-y-4">
      <h2 className="text-xl font-semibold text-[var(--color-ink-900)]">
        Upcoming compliance calendar
      </h2>
      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="flex items-center justify-between rounded-2xl border border-[var(--color-border)] bg-white/80 px-4 py-3"
          >
            <div>
              <p className="font-medium text-[var(--color-ink-900)]">{alert.title}</p>
              <p className="text-sm text-[var(--color-ink-600)]">{alert.type.replaceAll("_", " ")}</p>
            </div>
            <p className="text-sm font-semibold text-[var(--color-brand-700)]">
              {alert.due_date ? formatDate(alert.due_date) : "Review"}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
