import { Skeleton } from "@/components/ui/skeleton";

export default function EditTransactionLoading() {
  return (
    <div className="space-y-5">
      <Skeleton className="h-24" />
      <Skeleton className="h-[680px]" />
    </div>
  );
}
