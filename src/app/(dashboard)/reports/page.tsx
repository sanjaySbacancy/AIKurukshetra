import { CollectionsChart } from "@/components/reports/CollectionsChart";
import { ExportButton } from "@/components/reports/ExportButton";
import { LiabilityChart } from "@/components/reports/LiabilityChart";
import { Card } from "@/components/ui/card";
import { getFilings, getPrimaryCompany, getTransactions } from "@/lib/queries";

export default async function ReportsPage() {
  const company = await getPrimaryCompany();
  const [transactions, filings] = await Promise.all([
    getTransactions({ companyId: company?.id }),
    getFilings(company?.id),
  ]);

  const liabilityData = filings.map((filing) => ({
    label: filing.filing_ref,
    totalTax: Number(filing.total_tax),
  }));

  const collectionsData = ["pending", "calculated", "filed", "voided"].map((status) => ({
    label: status,
    value: transactions.filter((transaction) => transaction.status === status).length,
  }));

  const csv = [
    "reference,customer,amount,tax_amount,status",
    ...transactions.map((transaction) =>
      [
        transaction.transaction_ref,
        transaction.customer_name ?? "",
        transaction.amount,
        transaction.tax_amount,
        transaction.status,
      ].join(","),
    ),
  ].join("\n");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
            Reports
          </p>
          <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
            Liability and collections analytics
          </h1>
        </div>
        <ExportButton content={csv} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-[var(--color-ink-900)]">Tax liability by filing</h2>
          <LiabilityChart data={liabilityData} />
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-[var(--color-ink-900)]">Transaction status mix</h2>
          <CollectionsChart data={collectionsData} />
        </Card>
      </div>
    </div>
  );
}
