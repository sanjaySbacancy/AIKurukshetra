import { AlertTriangle, FileSpreadsheet, Wallet2, Waypoints } from "lucide-react";

import { AlertsWidget } from "@/components/dashboard/AlertsWidget";
import { RecentFilings } from "@/components/dashboard/RecentFilings";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { EmptyState } from "@/components/ui/empty-state";
import { getAlerts, getDashboardStats, getFilings, getPrimaryCompany } from "@/lib/queries";
import { formatCurrency } from "@/lib/utils";

export default async function DashboardPage() {
  const company = await getPrimaryCompany();
  if (!company) {
    return (
      <EmptyState
        actionHref="/transactions/add"
        actionLabel="Add transaction"
        description="Create a company and transactions to activate the dashboard."
        title="No company data available"
      />
    );
  }

  const [stats, filings, alerts] = await Promise.all([
    getDashboardStats(company.id),
    getFilings(company.id),
    getAlerts(company.id),
  ]);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          icon={<Wallet2 className="h-5 w-5" />}
          label="Transactions"
          value={String(stats.totalTransactions)}
        />
        <StatsCard
          icon={<Waypoints className="h-5 w-5" />}
          label="Tax collected"
          value={formatCurrency(stats.totalTaxCollected)}
        />
        <StatsCard
          icon={<FileSpreadsheet className="h-5 w-5" />}
          label="Pending filings"
          value={String(stats.pendingFilings)}
        />
        <StatsCard
          icon={<AlertTriangle className="h-5 w-5" />}
          label="Active alerts"
          value={String(stats.activeAlerts)}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <RecentFilings filings={filings} />
        <AlertsWidget alerts={alerts} />
      </section>
    </div>
  );
}
