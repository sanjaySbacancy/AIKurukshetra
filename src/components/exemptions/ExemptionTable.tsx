import { ExemptionStatusBadge } from "@/components/exemptions/ExemptionStatusBadge";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Database } from "@/types/database";

type Exemption = Database["public"]["Tables"]["exemption_certificates"]["Row"];
type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"];

export function ExemptionTable({
  exemptions,
  jurisdictions,
}: {
  exemptions: Exemption[];
  jurisdictions: Jurisdiction[];
}) {
  const lookup = new Map(jurisdictions.map((item) => [item.id, item.name]));

  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[var(--color-border)] text-sm">
          <thead className="bg-[var(--color-page)] text-left text-xs uppercase tracking-[0.16em] text-[var(--color-ink-500)]">
            <tr>
              <th className="px-5 py-4">Certificate</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Jurisdiction</th>
              <th className="px-5 py-4">Issued</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)] bg-white/80">
            {exemptions.map((item) => (
              <tr key={item.id}>
                <td className="px-5 py-4 font-semibold text-[var(--color-ink-900)]">
                  {item.certificate_number}
                </td>
                <td className="px-5 py-4">{item.customer_name}</td>
                <td className="px-5 py-4">
                  {lookup.get(item.jurisdiction_id ?? "") ?? "Unknown"}
                </td>
                <td className="px-5 py-4">{formatDate(item.issue_date)}</td>
                <td className="px-5 py-4">
                  <ExemptionStatusBadge status={item.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
