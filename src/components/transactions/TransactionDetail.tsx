import Link from "next/link";

import { DeleteTransactionDialog } from "@/components/transactions/DeleteTransactionDialog";
import { TransactionStatusBadge } from "@/components/transactions/TransactionStatusBadge";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Transaction = Database["public"]["Tables"]["transactions"]["Row"];
type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"] | null;
type Exemption = Database["public"]["Tables"]["exemption_certificates"]["Row"] | null;

export function TransactionDetail({
  exemption,
  jurisdiction,
  transaction,
}: {
  exemption: Exemption;
  jurisdiction: Jurisdiction;
  transaction: Transaction;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
            Transaction detail
          </p>
          <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
            {transaction.transaction_ref}
          </h1>
        </div>
        <div className="flex gap-3">
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-white/80 px-4 py-2 text-sm font-semibold text-[var(--color-ink-800)]"
            href={`/transactions/${transaction.id}/edit`}
          >
            Edit
          </Link>
          <DeleteTransactionDialog id={transaction.id} />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Amount</p>
          <p className="mt-2 text-2xl font-semibold">{formatCurrency(Number(transaction.amount))}</p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Tax amount</p>
          <p className="mt-2 text-2xl font-semibold">
            {formatCurrency(Number(transaction.tax_amount))}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Status</p>
          <div className="mt-3">
            <TransactionStatusBadge status={transaction.status} />
          </div>
        </Card>
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Transaction date</p>
          <p className="mt-2 text-2xl font-semibold">{formatDate(transaction.transaction_date)}</p>
        </Card>
      </div>
      <Card className="space-y-4">
        <h2 className="text-xl font-semibold text-[var(--color-ink-900)]">Context</h2>
        <dl className="grid gap-4 md:grid-cols-2">
          <div>
            <dt className="text-sm text-[var(--color-ink-500)]">Customer</dt>
            <dd className="mt-1 font-medium text-[var(--color-ink-900)]">
              {transaction.customer_name}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-[var(--color-ink-500)]">Jurisdiction</dt>
            <dd className="mt-1 font-medium text-[var(--color-ink-900)]">
              {jurisdiction?.name ?? "Unassigned"}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-[var(--color-ink-500)]">Exemption</dt>
            <dd className="mt-1 font-medium text-[var(--color-ink-900)]">
              {exemption?.certificate_number ?? "None"}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-[var(--color-ink-500)]">Taxable</dt>
            <dd className="mt-1 font-medium text-[var(--color-ink-900)]">
              {transaction.is_taxable ? "Yes" : "No"}
            </dd>
          </div>
        </dl>
        <div>
          <p className="text-sm text-[var(--color-ink-500)]">Description</p>
          <p className="mt-2 text-sm leading-7 text-[var(--color-ink-700)]">
            {transaction.description}
          </p>
        </div>
      </Card>
    </div>
  );
}
