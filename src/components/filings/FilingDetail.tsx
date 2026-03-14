import { SubmitFilingDialog } from "@/components/filings/SubmitFilingDialog";
import { FilingStatusBadge } from "@/components/filings/FilingStatusBadge";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Filing = Database["public"]["Tables"]["tax_returns"]["Row"];
type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"] | null;

export function FilingDetail({
  filing,
  jurisdiction,
}: {
  filing: Filing;
  jurisdiction: Jurisdiction;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
            Filing detail
          </p>
          <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
            {filing.filing_ref}
          </h1>
        </div>
        {filing.status !== "submitted" && filing.status !== "accepted" ? (
          <SubmitFilingDialog id={filing.id} />
        ) : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Jurisdiction</p>
          <p className="mt-2 text-xl font-semibold">{jurisdiction?.name ?? "Unknown"}</p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Due date</p>
          <p className="mt-2 text-xl font-semibold">
            {filing.due_date ? formatDate(filing.due_date) : "TBD"}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Total tax</p>
          <p className="mt-2 text-xl font-semibold">{formatCurrency(Number(filing.total_tax))}</p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Status</p>
          <div className="mt-3">
            <FilingStatusBadge status={filing.status} />
          </div>
        </Card>
      </div>
      <Card className="space-y-3">
        <h2 className="text-xl font-semibold text-[var(--color-ink-900)]">Summary</h2>
        <p className="text-sm text-[var(--color-ink-700)]">
          Total sales {formatCurrency(Number(filing.total_sales))}, taxable sales{" "}
          {formatCurrency(Number(filing.taxable_sales))}, exempt sales{" "}
          {formatCurrency(Number(filing.exempt_sales))}.
        </p>
        <p className="text-sm text-[var(--color-ink-600)]">{filing.notes ?? "No notes."}</p>
      </Card>
    </div>
  );
}
