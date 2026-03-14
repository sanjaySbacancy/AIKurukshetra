import Link from "next/link";

import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="app-shell">
      <div className="page-frame flex min-h-screen items-center justify-center px-4 py-10">
        <Card className="max-w-xl space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-700)]">
            Not found
          </p>
          <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
            This page does not exist.
          </h1>
          <p className="text-sm leading-7 text-[var(--color-ink-600)]">
            The route may have changed, or the requested record is no longer available.
          </p>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-[var(--color-brand-500)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-600)]"
            href="/dashboard"
          >
            Return to dashboard
          </Link>
        </Card>
      </div>
    </main>
  );
}
