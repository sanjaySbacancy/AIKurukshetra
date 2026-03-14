import Link from "next/link";

import { FilingTable } from "@/components/filings/FilingTable";
import { EmptyState } from "@/components/ui/empty-state";
import { getFilings, getJurisdictions, getPrimaryCompany } from "@/lib/queries";

export default async function FilingsPage() {
  const company = await getPrimaryCompany();
  const [filings, jurisdictions] = await Promise.all([
    getFilings(company?.id),
    getJurisdictions(),
  ]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
            Filings
          </p>
          <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
            Sales tax return workspace
          </h1>
        </div>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-[var(--color-brand-500)] px-4 py-2 text-sm font-semibold text-white"
          href="/filings/new"
        >
          Prepare new filing
        </Link>
      </div>
      {filings.length ? (
        <FilingTable filings={filings} jurisdictions={jurisdictions} />
      ) : (
        <EmptyState
          actionHref="/filings/new"
          actionLabel="Prepare filing"
          description="No returns have been prepared yet."
          title="No filings yet"
        />
      )}
    </div>
  );
}
