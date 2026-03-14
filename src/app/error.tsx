"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="app-shell">
        <div className="page-frame flex min-h-screen items-center justify-center px-4 py-10">
          <Card className="max-w-xl space-y-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-700)]">
              Application error
            </p>
            <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
              Something interrupted TaxFlow Pro.
            </h1>
            <p className="text-sm leading-7 text-[var(--color-ink-600)]">
              The page failed to render. Try again once, and if it persists, reload the
              application.
            </p>
            <div className="flex justify-center">
              <Button onClick={reset}>Retry page</Button>
            </div>
          </Card>
        </div>
      </body>
    </html>
  );
}
