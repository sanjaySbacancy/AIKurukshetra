import { notFound } from "next/navigation";

import { FilingDetail } from "@/components/filings/FilingDetail";
import { getFilingById, getJurisdictionById } from "@/lib/queries";

export default async function FilingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const filing = await getFilingById(id);
  if (!filing) notFound();

  const jurisdiction = await getJurisdictionById(filing.jurisdiction_id);
  return <FilingDetail filing={filing} jurisdiction={jurisdiction} />;
}
