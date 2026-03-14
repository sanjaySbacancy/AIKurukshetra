import { notFound } from "next/navigation";

import { TransactionDetail } from "@/components/transactions/TransactionDetail";
import { getExemptionById, getJurisdictionById, getTransactionById } from "@/lib/queries";

export default async function TransactionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const transaction = await getTransactionById(id);
  if (!transaction) notFound();

  const [jurisdiction, exemption] = await Promise.all([
    transaction.jurisdiction_id ? getJurisdictionById(transaction.jurisdiction_id) : null,
    transaction.exemption_id ? getExemptionById(transaction.exemption_id) : null,
  ]);

  return (
    <TransactionDetail
      exemption={exemption}
      jurisdiction={jurisdiction}
      transaction={transaction}
    />
  );
}
