import Link from "next/link";

import { Card } from "./card";

export function EmptyState({
  actionHref,
  actionLabel,
  description,
  title,
}: {
  actionHref?: string;
  actionLabel?: string;
  description: string;
  title: string;
}) {
  return (
    <Card className="border-dashed text-center">
      <div className="mx-auto max-w-md space-y-3">
        <h3 className="text-xl font-semibold text-[var(--color-ink-900)]">{title}</h3>
        <p className="text-sm leading-6 text-[var(--color-ink-600)]">{description}</p>
        {actionHref && actionLabel ? (
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-[var(--color-brand-500)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-600)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-500)] focus-visible:ring-offset-2"
            href={actionHref}
          >
            {actionLabel}
          </Link>
        ) : null}
      </div>
    </Card>
  );
}
