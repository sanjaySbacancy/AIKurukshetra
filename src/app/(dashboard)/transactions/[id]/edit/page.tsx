import { notFound } from "next/navigation";

import { TransactionForm } from "@/components/transactions/TransactionForm";
import {
  getExemptions,
  getJurisdictions,
  getPrimaryCompany,
  getTransactionById,
} from "@/lib/queries";

export default async function EditTransactionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const transaction = await getTransactionById(id);
  if (!transaction) notFound();

  const company = await getPrimaryCompany();
  const [jurisdictions, exemptions] = await Promise.all([
    getJurisdictions(),
    getExemptions(company?.id),
  ]);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
          Edit transaction
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
          Update transaction context
        </h1>
      </div>
      <TransactionForm
        companies={company ? [company] : []}
        exemptions={exemptions}
        jurisdictions={jurisdictions}
        transaction={transaction}
      />
    </div>
  );
}
