import Link from "next/link";

import { FilingStatusBadge } from "@/components/filings/FilingStatusBadge";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Filing = Database["public"]["Tables"]["tax_returns"]["Row"];

export function RecentFilings({ filings }: { filings: Filing[] }) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[var(--color-ink-900)]">Recent filings</h2>
        <Link className="text-sm font-semibold text-[var(--color-brand-700)]" href="/filings">
          View all
        </Link>
      </div>
      <div className="space-y-3">
        {filings.slice(0, 3).map((filing) => (
          <Link
            key={filing.id}
            className="block rounded-2xl border border-[var(--color-border)] bg-white/70 p-4 transition hover:bg-white"
            href={`/filings/${filing.id}`}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-[var(--color-ink-900)]">{filing.filing_ref}</p>
                <p className="mt-1 text-sm text-[var(--color-ink-600)]">
                  Due {filing.due_date ? formatDate(filing.due_date) : "TBD"}
                </p>
              </div>
              <FilingStatusBadge status={filing.status} />
            </div>
            <p className="mt-3 text-sm text-[var(--color-ink-600)]">
              Total tax {formatCurrency(Number(filing.total_tax))}
            </p>
          </Link>
        ))}
      </div>
    </Card>
  );
}
