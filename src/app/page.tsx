import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  FileSpreadsheet,
  Globe2,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const highlights = [
  {
    icon: FileSpreadsheet,
    title: "Transaction intelligence",
    copy: "Calculate tax liabilities across jurisdictions with a clear operational ledger.",
  },
  {
    icon: CalendarDays,
    title: "Compliance deadlines",
    copy: "Track filing due dates, rate changes, and expiring exemptions in one place.",
  },
  {
    icon: Globe2,
    title: "Jurisdiction visibility",
    copy: "Keep current rates, filings, and exemptions aligned by state and locality.",
  },
];

export default function LandingPage() {
  return (
    <main className="app-shell glass-grid">
      <div className="page-frame px-4 py-8 md:px-6 md:py-10">
        <header className="flex flex-col gap-4 rounded-[30px] border border-white/60 bg-white/70 px-5 py-4 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-700)]">
              TaxFlow Pro
            </p>
            <h1 className="text-lg font-semibold text-[var(--color-ink-900)]">
              Intelligent tax automation platform
            </h1>
          </div>
          <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto">
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold text-[var(--color-ink-700)] transition hover:bg-white"
              href="/login"
            >
              Log in
            </Link>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-[var(--color-brand-500)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-600)]"
              href="/register"
            >
              Create account
            </Link>
          </div>
        </header>

        <section className="grid gap-8 py-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-brand-100)] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-700)]">
              <BadgeCheck className="h-4 w-4" />
              Audit-ready workflow for lean finance teams
            </div>
            <div className="space-y-4">
              <h2 className="max-w-3xl text-5xl font-semibold tracking-[-0.04em] text-[var(--color-ink-900)]">
                Move from manual tax ops to a single command center.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-[var(--color-ink-600)]">
                TaxFlow Pro centralizes transaction tax calculations, sales tax filings,
                exemption certificates, and deadline monitoring in one responsive workspace.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[var(--color-panel)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-panel-muted)]"
                href="/register"
              >
                Start locally
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-white/70 px-5 py-3 text-sm font-semibold text-[var(--color-ink-800)] transition hover:bg-white"
                href="/dashboard"
              >
                View dashboard
              </Link>
            </div>
          </div>

          <Card className="overflow-hidden bg-[linear-gradient(180deg,#102542_0%,#18355f_100%)] text-white">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-white/60">
                    Live snapshot
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">Q1 compliance posture</h3>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                  Healthy
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/8 p-5">
                  <p className="text-sm text-white/60">Tax collected</p>
                  <p className="mt-3 text-3xl font-semibold">$3.0K</p>
                </div>
                <div className="rounded-3xl bg-white/8 p-5">
                  <p className="text-sm text-white/60">Filings queued</p>
                  <p className="mt-3 text-3xl font-semibold">2</p>
                </div>
                <div className="rounded-3xl bg-white/8 p-5 sm:col-span-2">
                  <p className="text-sm text-white/60">Critical focus</p>
                  <p className="mt-3 text-base leading-7 text-white/90">
                    New York Q1 return due on April 20, 2025 and Texas nexus threshold
                    review still open.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="grid gap-5 pb-10 md:grid-cols-3">
          {highlights.map(({ copy, icon: Icon, title }) => (
            <Card key={title} className="space-y-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-brand-100)] text-[var(--color-brand-700)]">
                <Icon className="h-5 w-5" />
              </span>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-[var(--color-ink-900)]">{title}</h3>
                <p className="text-sm leading-7 text-[var(--color-ink-600)]">{copy}</p>
              </div>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
}
