import { AlertCard } from "@/components/compliance/AlertCard";
import { ComplianceCalendar } from "@/components/compliance/ComplianceCalendar";
import { getAlerts, getPrimaryCompany } from "@/lib/queries";

export default async function CompliancePage() {
  const company = await getPrimaryCompany();
  const alerts = await getAlerts(company?.id);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
          Compliance
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
          Deadline and alert calendar
        </h1>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4">
          {alerts.map((alert) => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
        <ComplianceCalendar alerts={alerts} />
      </div>
    </div>
  );
}
