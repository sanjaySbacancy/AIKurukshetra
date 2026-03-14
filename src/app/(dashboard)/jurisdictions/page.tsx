import Link from "next/link";

import { Card } from "@/components/ui/card";
import { getJurisdictions, getTaxRatesByJurisdiction } from "@/lib/queries";
import { formatPercent } from "@/lib/utils";

export default async function JurisdictionsPage() {
  const [jurisdictions, rates] = await Promise.all([
    getJurisdictions(),
    getTaxRatesByJurisdiction(),
  ]);
  const rateMap = new Map(rates.map((rate) => [rate.jurisdiction_id, rate.rate]));

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
          Jurisdictions
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
          Tax rate coverage map
        </h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {jurisdictions.map((jurisdiction) => (
          <Link key={jurisdiction.id} href={`/jurisdictions/${jurisdiction.id}`}>
            <Card className="h-full transition hover:bg-white">
              <p className="text-sm uppercase tracking-[0.16em] text-[var(--color-ink-500)]">
                {jurisdiction.type}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-[var(--color-ink-900)]">
                {jurisdiction.name}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink-600)]">
                {jurisdiction.code} {jurisdiction.state ? `• ${jurisdiction.state}` : ""}
              </p>
              <p className="mt-4 text-2xl font-semibold text-[var(--color-brand-700)]">
                {formatPercent(Number(rateMap.get(jurisdiction.id) ?? 0))}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
