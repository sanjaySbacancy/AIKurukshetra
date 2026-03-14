import { TransactionForm } from "@/components/transactions/TransactionForm";
import { getExemptions, getJurisdictions, getPrimaryCompany } from "@/lib/queries";

export default async function AddTransactionPage() {
  const company = await getPrimaryCompany();
  const jurisdictions = await getJurisdictions();
  const exemptions = await getExemptions(company?.id);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
          New transaction
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
          Add a taxable transaction
        </h1>
      </div>
      <TransactionForm
        companies={company ? [company] : []}
        exemptions={exemptions}
        jurisdictions={jurisdictions}
      />
    </div>
  );
}
