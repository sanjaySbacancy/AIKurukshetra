import { DeleteExemptionDialog } from "@/components/exemptions/DeleteExemptionDialog";
import { ExemptionForm } from "@/components/exemptions/ExemptionForm";
import { ExemptionTable } from "@/components/exemptions/ExemptionTable";
import { Card } from "@/components/ui/card";
import { getExemptions, getJurisdictions, getPrimaryCompany } from "@/lib/queries";

export default async function ExemptionsPage() {
  const company = await getPrimaryCompany();
  const [jurisdictions, exemptions] = await Promise.all([
    getJurisdictions(),
    getExemptions(company?.id),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
          Exemptions
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
          Exemption certificate register
        </h1>
      </div>
      <ExemptionForm companies={company ? [company] : []} jurisdictions={jurisdictions} />
      <ExemptionTable exemptions={exemptions} jurisdictions={jurisdictions} />
      <Card className="space-y-3">
        <h2 className="text-xl font-semibold text-[var(--color-ink-900)]">Manage existing certificates</h2>
        <div className="flex flex-wrap gap-3">
          {exemptions.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-white/80 px-4 py-3"
            >
              <div>
                <p className="font-medium text-[var(--color-ink-900)]">{item.certificate_number}</p>
                <p className="text-sm text-[var(--color-ink-600)]">{item.customer_name}</p>
              </div>
              <DeleteExemptionDialog id={item.id} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
