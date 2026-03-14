import { EmptyState } from "@/components/ui/empty-state";

export function EmptyTransactionsState() {
  return (
    <EmptyState
      actionHref="/transactions/add"
      actionLabel="Add transaction"
      description="Create your first transaction to start calculating tax liability across jurisdictions."
      title="No transactions yet"
    />
  );
}
