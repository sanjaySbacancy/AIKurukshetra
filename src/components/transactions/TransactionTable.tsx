import Link from "next/link";

import { TransactionStatusBadge } from "@/components/transactions/TransactionStatusBadge";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Transaction = Database["public"]["Tables"]["transactions"]["Row"];
type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"];

export function TransactionTable({
  jurisdictions,
  transactions,
}: {
  jurisdictions: Jurisdiction[];
  transactions: Transaction[];
}) {
  const jurisdictionMap = new Map(jurisdictions.map((item) => [item.id, item.name]));

  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[var(--color-border)] text-sm">
          <thead className="bg-[var(--color-page)] text-left text-xs uppercase tracking-[0.16em] text-[var(--color-ink-500)]">
            <tr>
              <th className="px-5 py-4">Reference</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Jurisdiction</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Tax</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)] bg-white/80">
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="transition hover:bg-white">
                <td className="px-5 py-4 font-semibold text-[var(--color-ink-900)]">
                  <Link href={`/transactions/${transaction.id}`}>{transaction.transaction_ref}</Link>
                </td>
                <td className="px-5 py-4 text-[var(--color-ink-700)]">
                  {transaction.customer_name ?? "Unknown"}
                </td>
                <td className="px-5 py-4 text-[var(--color-ink-700)]">
                  {jurisdictionMap.get(transaction.jurisdiction_id ?? "") ?? "Unassigned"}
                </td>
                <td className="px-5 py-4">{formatCurrency(Number(transaction.amount))}</td>
                <td className="px-5 py-4">{formatCurrency(Number(transaction.tax_amount))}</td>
                <td className="px-5 py-4">
                  <TransactionStatusBadge status={transaction.status} />
                </td>
                <td className="px-5 py-4 text-[var(--color-ink-600)]">
                  {formatDate(transaction.transaction_date)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
