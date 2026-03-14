import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";

export function StatsCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: ReactNode;
}) {
  return (
    <Card className="space-y-4">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-brand-100)] text-[var(--color-brand-700)]">
        {icon}
      </div>
      <div>
        <p className="text-sm text-[var(--color-ink-500)]">{label}</p>
        <p className="mt-2 text-3xl font-semibold text-[var(--color-ink-900)]">{value}</p>
      </div>
    </Card>
  );
}
