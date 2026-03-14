import { Skeleton } from "@/components/ui/skeleton";

export default function ExemptionsLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-24" />
      <Skeleton className="h-[520px]" />
      <Skeleton className="h-[420px]" />
    </div>
  );
}
