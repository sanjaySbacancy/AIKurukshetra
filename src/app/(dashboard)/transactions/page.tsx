import Link from "next/link";

import { EmptyTransactionsState } from "@/components/transactions/EmptyTransactionsState";
import { TransactionFilters } from "@/components/transactions/TransactionFilters";
import { TransactionTable } from "@/components/transactions/TransactionTable";
import { getJurisdictions, getPrimaryCompany, getTransactions } from "@/lib/queries";

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const company = await getPrimaryCompany();
  const jurisdictions = await getJurisdictions();
  const transactions = await getTransactions({
    companyId: company?.id,
    jurisdiction:
      typeof params.jurisdiction === "string" && params.jurisdiction !== "all"
        ? params.jurisdiction
        : undefined,
    search: typeof params.search === "string" ? params.search : undefined,
    status: typeof params.status === "string" ? params.status : undefined,
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
            Transactions
          </p>
          <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
            Taxable sales ledger
          </h1>
        </div>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-[var(--color-brand-500)] px-4 py-2 text-sm font-semibold text-white"
          href="/transactions/add"
        >
          Add transaction
        </Link>
      </div>
      <TransactionFilters jurisdictions={jurisdictions} searchParams={params} />
      {transactions.length ? (
        <TransactionTable jurisdictions={jurisdictions} transactions={transactions} />
      ) : (
        <EmptyTransactionsState />
      )}
    </div>
  );
}
