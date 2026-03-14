import { Skeleton } from "@/components/ui/skeleton";

export default function JurisdictionDetailLoading() {
  return (
    <div className="space-y-5">
      <Skeleton className="h-24" />
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-36" />
        ))}
      </div>
      <Skeleton className="h-[320px]" />
    </div>
  );
}
