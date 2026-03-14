import { Skeleton } from "@/components/ui/skeleton";

export default function RootLoading() {
  return (
    <main className="app-shell">
      <div className="page-frame space-y-6 px-4 py-8">
        <Skeleton className="h-24" />
        <Skeleton className="h-[420px]" />
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-64" />
          ))}
        </div>
      </div>
    </main>
  );
}
