import { notFound } from "next/navigation";

import { Card } from "@/components/ui/card";
import {
  getJurisdictionById,
  getTaxRatesByJurisdiction,
  getTransactions,
} from "@/lib/queries";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default async function JurisdictionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const jurisdiction = await getJurisdictionById(id);
  if (!jurisdiction) notFound();

  const [rates, transactions] = await Promise.all([
    getTaxRatesByJurisdiction(),
    getTransactions({ jurisdiction: id }),
  ]);
  const rate = rates.find((item) => item.jurisdiction_id === id);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
          Jurisdiction detail
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
          {jurisdiction.name}
        </h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Current rate</p>
          <p className="mt-2 text-3xl font-semibold">
            {formatPercent(Number(rate?.rate ?? 0))}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Transactions</p>
          <p className="mt-2 text-3xl font-semibold">{transactions.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--color-ink-500)]">Tax collected</p>
          <p className="mt-2 text-3xl font-semibold">
            {formatCurrency(
              transactions.reduce((sum, item) => sum + Number(item.tax_amount), 0),
            )}
          </p>
        </Card>
      </div>
      <Card>
        <h2 className="text-xl font-semibold text-[var(--color-ink-900)]">Recent activity</h2>
        <div className="mt-4 space-y-3">
          {transactions.slice(0, 5).map((transaction) => (
            <div
              key={transaction.id}
              className="rounded-2xl border border-[var(--color-border)] bg-white/75 px-4 py-3"
            >
              <p className="font-medium text-[var(--color-ink-900)]">
                {transaction.transaction_ref} • {formatCurrency(Number(transaction.amount))}
              </p>
              <p className="text-sm text-[var(--color-ink-600)]">{transaction.description}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
