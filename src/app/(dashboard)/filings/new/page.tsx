import { FilingForm } from "@/components/filings/FilingForm";
import { getJurisdictions, getPrimaryCompany } from "@/lib/queries";

export default async function NewFilingPage() {
  const company = await getPrimaryCompany();
  const jurisdictions = await getJurisdictions();

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
          New filing
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
          Prepare a tax return
        </h1>
      </div>
      <FilingForm companies={company ? [company] : []} jurisdictions={jurisdictions} />
    </div>
  );
}
