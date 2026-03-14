import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-2xl bg-[linear-gradient(90deg,rgba(214,222,236,0.58),rgba(255,255,255,0.95),rgba(214,222,236,0.58))] bg-[length:200%_100%]",
        className,
      )}
    />
  );
}
