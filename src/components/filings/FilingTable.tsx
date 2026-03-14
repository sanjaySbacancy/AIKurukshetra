import Link from "next/link";

import { FilingStatusBadge } from "@/components/filings/FilingStatusBadge";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Filing = Database["public"]["Tables"]["tax_returns"]["Row"];
type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"];

export function FilingTable({
  filings,
  jurisdictions,
}: {
  filings: Filing[];
  jurisdictions: Jurisdiction[];
}) {
  const lookup = new Map(jurisdictions.map((item) => [item.id, item.name]));
  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[var(--color-border)] text-sm">
          <thead className="bg-[var(--color-page)] text-left text-xs uppercase tracking-[0.16em] text-[var(--color-ink-500)]">
            <tr>
              <th className="px-5 py-4">Filing</th>
              <th className="px-5 py-4">Jurisdiction</th>
              <th className="px-5 py-4">Total tax</th>
              <th className="px-5 py-4">Due date</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)] bg-white/80">
            {filings.map((filing) => (
              <tr key={filing.id}>
                <td className="px-5 py-4 font-semibold text-[var(--color-ink-900)]">
                  <Link href={`/filings/${filing.id}`}>{filing.filing_ref}</Link>
                </td>
                <td className="px-5 py-4">{lookup.get(filing.jurisdiction_id) ?? "Unknown"}</td>
                <td className="px-5 py-4">{formatCurrency(Number(filing.total_tax))}</td>
                <td className="px-5 py-4">
                  {filing.due_date ? formatDate(filing.due_date) : "TBD"}
                </td>
                <td className="px-5 py-4">
                  <FilingStatusBadge status={filing.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
